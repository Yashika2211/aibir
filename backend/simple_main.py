"""
AIBIR - Simplified Backend for Quick Demo
FastAPI Backend with Essential Features Only
"""

from fastapi import FastAPI, File, UploadFile, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict, Any
import uvicorn
import os
from datetime import datetime, timedelta
import logging
from passlib.context import CryptContext
from jose import JWTError, jwt
import json

# Initialize FastAPI app
app = FastAPI(
    title="AIBIR - AI Internship Recommendation Engine",
    description="Smart India Hackathon 2025 - AI-powered internship matching platform",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Configuration
SECRET_KEY = "aibir-hackathon-secret-key-2025"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# In-memory storage for demo
users_db = {}
students_db = {}
campaigns_db = {}

# Pydantic models
class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: Optional[str] = None
    location: Optional[str] = None

class Token(BaseModel):
    access_token: str
    token_type: str
    user: dict

# Authentication utilities
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = users_db.get(email)
    if user is None:
        raise credentials_exception
    return user

# Logging setup
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "AIBIR API is running!",
        "version": "1.0.0",
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    }

# Authentication endpoints
@app.post("/auth/register", response_model=Token)
async def register(user_data: UserRegister):
    """Register a new user"""
    try:
        # Check if user already exists
        if user_data.email in users_db:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        # Create new user
        hashed_password = get_password_hash(user_data.password)
        user = {
            "id": len(users_db) + 1,
            "name": user_data.name,
            "email": user_data.email,
            "password_hash": hashed_password,
            "phone": user_data.phone,
            "location": user_data.location,
            "created_at": datetime.now().isoformat()
        }
        users_db[user_data.email] = user
        
        # Create access token
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user["email"]}, expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "phone": user["phone"],
                "location": user["location"]
            }
        }
        
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        raise HTTPException(status_code=500, detail="Registration failed")

@app.post("/auth/login", response_model=Token)
async def login(user_credentials: UserLogin):
    """Login user"""
    try:
        # Authenticate user
        user = users_db.get(user_credentials.email)
        if not user or not verify_password(user_credentials.password, user["password_hash"]):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Create access token
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user["email"]}, expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"],
                "phone": user["phone"],
                "location": user["location"]
            }
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(status_code=500, detail="Login failed")

@app.post("/auth/logout")
async def logout():
    """Logout user (client-side token removal)"""
    return {"message": "Successfully logged out"}

@app.post("/upload-resume")
async def upload_resume(
    resume: UploadFile = File(...),
    student_name: str = None,
    student_email: EmailStr = None,
    student_phone: Optional[str] = None,
    student_location: Optional[str] = None,
):
    """Upload and parse student resume (simplified version)"""
    try:
        logger.info(f"Processing resume upload for {student_email}")
        
        # Validate file
        if resume.content_type not in ["application/pdf", "text/plain"]:
            raise HTTPException(status_code=400, detail="Only PDF and TXT files supported in demo mode")
        
        # Mock skill extraction
        extracted_skills = ["React", "JavaScript", "Python", "CSS", "HTML", "Git", "Node.js"]
        
        # Create student profile
        student_id = f"student_{datetime.now().timestamp()}"
        student_data = {
            "student_id": student_id,
            "name": student_name,
            "email": student_email,
            "phone": student_phone,
            "location": student_location,
            "extracted_skills": extracted_skills,
            "experience_level": "Intermediate",
            "education": "Computer Science Engineering",
            "interests": ["Frontend Development", "Web Development", "Software Engineering"],
            "created_at": datetime.now().isoformat()
        }
        
        students_db[student_id] = student_data
        
        return {
            "student_id": student_id,
            "message": "Resume processed successfully",
            "extracted_skills": extracted_skills,
            "experience_level": "Intermediate",
            "education": "Computer Science Engineering",
            "interests": ["Frontend Development", "Web Development", "Software Engineering"],
            "processing_status": "completed"
        }
        
    except Exception as e:
        logger.error(f"Error processing resume: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Resume processing failed: {str(e)}")

@app.post("/recommend/{student_id}")
async def generate_recommendations(student_id: str):
    """Generate AI-powered internship recommendations (mock data)"""
    try:
        logger.info(f"Generating recommendations for student {student_id}")
        
        # Mock recommendations data
        recommendations = [
            {
                "internship_id": "INT001",
                "title": "Frontend Developer Intern",
                "company": "TechCorp Solutions",
                "match_percentage": 94,
                "required_skills": ["React", "JavaScript", "CSS", "HTML", "Git", "TypeScript"],
                "matched_skills": ["React", "JavaScript", "CSS", "HTML", "Git"],
                "missing_skills": ["TypeScript"],
                "explanation": "Excellent match! Your React and JavaScript expertise aligns perfectly with this role. Consider learning TypeScript to become an even stronger candidate.",
                "apply_link": "https://techcorp.com/careers/frontend-intern",
                "location": "Bangalore, India",
                "duration": "3 months",
                "stipend": "₹25,000/month",
                "company_logo": "https://via.placeholder.com/100x100/007AFF/white?text=TC",
                "job_type": "Remote",
                "posted_date": "2025-01-15",
                "application_deadline": "2025-02-15",
                "description": "Join our dynamic frontend team to build next-generation web applications using React and modern JavaScript frameworks.",
                "requirements": ["Strong knowledge of React and JavaScript", "Experience with responsive design", "Understanding of version control (Git)", "Problem-solving mindset"],
                "benefits": ["Mentorship program", "Flexible working hours", "Learning stipend", "Certificate of completion"]
            },
            {
                "internship_id": "INT002",
                "title": "Full Stack Development Intern",
                "company": "StartupXYZ",
                "match_percentage": 87,
                "required_skills": ["React", "Node.js", "MongoDB", "Express", "JavaScript", "Python"],
                "matched_skills": ["React", "JavaScript", "Python", "Node.js"],
                "missing_skills": ["MongoDB", "Express"],
                "explanation": "Great potential match! Your React and Python skills provide a solid foundation. This role offers excellent learning opportunities in backend technologies.",
                "apply_link": "https://startupxyz.com/internships",
                "location": "Remote",
                "duration": "6 months",
                "stipend": "₹30,000/month",
                "company_logo": "https://via.placeholder.com/100x100/5856D6/white?text=SXY",
                "job_type": "Hybrid",
                "posted_date": "2025-01-10",
                "application_deadline": "2025-02-10",
                "description": "Work on cutting-edge projects spanning frontend and backend development in a fast-paced startup environment.",
                "requirements": ["Knowledge of React or similar frontend framework", "Basic understanding of backend concepts", "Eagerness to learn new technologies", "Strong communication skills"],
                "benefits": ["Stock options", "Mentorship from senior developers", "Flexible schedule", "Modern tech stack exposure"]
            }
        ]
        
        return {
            "student_id": student_id,
            "recommendations": recommendations,
            "student_profile": students_db.get(student_id, {}),
            "matching_insights": {
                "total_matches_found": len(recommendations),
                "top_skills_in_demand": ["React", "JavaScript", "Python", "Node.js", "TypeScript"],
                "skill_gaps": ["TypeScript", "MongoDB", "Express", "Docker"],
                "career_suggestions": [
                    "Learn TypeScript to enhance React development",
                    "Explore backend technologies like Node.js",
                    "Build full-stack projects for portfolio",
                    "Contribute to open-source projects"
                ]
            },
            "total_matches": len(recommendations),
            "generated_at": datetime.now().isoformat()
        }
        
    except Exception as e:
        logger.error(f"Error generating recommendations: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Recommendation generation failed: {str(e)}")

@app.post("/cold-emails/send")
async def send_cold_emails(
    email_data: dict,
    current_user: dict = Depends(get_current_user)
):
    """Send cold emails to HR contacts (mock implementation)"""
    try:
        logger.info(f"Sending cold emails for user {current_user['email']}")
        
        # Mock email sending
        campaign_id = f"campaign_{datetime.now().timestamp()}"
        campaign = {
            "id": campaign_id,
            "user_email": current_user["email"],
            "name": f"Campaign {datetime.now().strftime('%Y-%m-%d %H:%M')}",
            "template": email_data.get('template', ''),
            "recipients": email_data.get('recipients', []),
            "sent_count": len(email_data.get('recipients', [])),
            "status": "sent",
            "created_at": datetime.now().isoformat()
        }
        campaigns_db[campaign_id] = campaign
        
        return {
            "success": True,
            "message": f"Successfully sent {len(email_data.get('recipients', []))} emails",
            "campaign_id": campaign_id
        }
        
    except Exception as e:
        logger.error(f"Error sending cold emails: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send emails")

@app.get("/cold-emails/campaigns")
async def get_email_campaigns(current_user: dict = Depends(get_current_user)):
    """Get user's email campaigns"""
    try:
        user_campaigns = [
            campaign for campaign in campaigns_db.values() 
            if campaign["user_email"] == current_user["email"]
        ]
        return user_campaigns
        
    except Exception as e:
        logger.error(f"Error getting campaigns: {str(e)}")
        return []

@app.get("/hr-contacts")
async def get_hr_contacts():
    """Get HR contacts database (mock data)"""
    return [
        {
            "id": 1,
            "company": "TechCorp Solutions",
            "name": "Sarah Johnson",
            "email": "sarah.johnson@techcorp.com",
            "position": "Senior HR Manager",
            "linkedin": "https://linkedin.com/in/sarahjohnson",
            "response_rate": 85,
            "last_active": "2 days ago"
        },
        {
            "id": 2,
            "company": "StartupXYZ",
            "name": "Michael Chen",
            "email": "michael.chen@startupxyz.com",
            "position": "Talent Acquisition Lead",
            "linkedin": "https://linkedin.com/in/michaelchen",
            "response_rate": 72,
            "last_active": "1 week ago"
        }
    ]

@app.get("/internships")
async def get_internships(
    skip: int = 0,
    limit: int = 50,
    location: Optional[str] = None,
    skills: Optional[str] = None,
    job_type: Optional[str] = None
):
    """Get paginated list of internships with filters (mock data)"""
    mock_internships = [
        {
            "internship_id": "INT003",
            "title": "Backend Developer Intern",
            "company": "CloudTech Systems",
            "location": "Pune, India",
            "duration": "4 months",
            "stipend": "₹28,000/month",
            "job_type": "On-site",
            "required_skills": ["Python", "Django", "PostgreSQL", "REST APIs"],
            "posted_date": "2025-01-14",
            "company_logo": "https://via.placeholder.com/60x60/4ECDC4/white?text=CTS",
            "rating": 4.2,
            "applications": 32
        }
    ]
    
    return {
        "internships": mock_internships[skip:skip + limit],
        "total_count": len(mock_internships),
        "skip": skip,
        "limit": limit
    }

if __name__ == "__main__":
    print("🚀 Starting AIBIR Backend Server...")
    print("📍 Server will be available at: http://localhost:8000")
    print("📚 API Documentation: http://localhost:8000/api/docs")
    print("🔄 Press Ctrl+C to stop the server")
    
    uvicorn.run(
        "simple_main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )