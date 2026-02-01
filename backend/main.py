"""
AIBIR - AI-Based Internship Recommendation Engine
FastAPI Backend with ML/AI Integration
"""

from fastapi import FastAPI, File, UploadFile, HTTPException, Depends, BackgroundTasks, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict, Any
import uvicorn
import os
from datetime import datetime, timedelta
import logging
from passlib.context import CryptContext
from jose import JWTError, jwt
from sqlalchemy.orm import Session

# Import our custom modules
from app.models.database import engine, SessionLocal, Base, User, StudentProfile
from app.models.schemas import *
from app.services.resume_parser import ResumeParser
from app.services.skill_extractor import SkillExtractor
from app.services.recommendation_engine import RecommendationEngine
from app.services.genai_assistant import GenAIAssistant
from app.utils.file_handler import FileHandler
from app.core.config import settings

# Create database tables
Base.metadata.create_all(bind=engine)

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
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Initialize services
resume_parser = ResumeParser()
skill_extractor = SkillExtractor()
recommendation_engine = RecommendationEngine()
genai_assistant = GenAIAssistant()
file_handler = FileHandler()

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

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
    encoded_jwt = jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)
    return encoded_jwt

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, settings.secret_key, algorithms=[settings.algorithm])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = db.query(User).filter(User.email == email).first()
    if user is None:
        raise credentials_exception
    return user

# Logging setup
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Pydantic models for auth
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
async def register(user_data: UserRegister, db: Session = Depends(get_db)):
    """Register a new user"""
    try:
        # Check if user already exists
        existing_user = db.query(User).filter(User.email == user_data.email).first()
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        # Create new user
        hashed_password = get_password_hash(user_data.password)
        db_user = User(
            name=user_data.name,
            email=user_data.email,
            password_hash=hashed_password,
            phone=user_data.phone,
            location=user_data.location
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        
        # Create access token
        access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
        access_token = create_access_token(
            data={"sub": db_user.email}, expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": db_user.id,
                "name": db_user.name,
                "email": db_user.email,
                "phone": db_user.phone,
                "location": db_user.location
            }
        }
        
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        raise HTTPException(status_code=500, detail="Registration failed")

@app.post("/auth/login", response_model=Token)
async def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    """Login user"""
    try:
        # Authenticate user
        user = db.query(User).filter(User.email == user_credentials.email).first()
        if not user or not verify_password(user_credentials.password, user.password_hash):
            raise HTTPException(status_code=401, detail="Invalid email or password")
        
        # Create access token
        access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
        access_token = create_access_token(
            data={"sub": user.email}, expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "phone": user.phone,
                "location": user.location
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

@app.get("/auth/linkedin")
async def linkedin_auth():
    """Redirect to LinkedIn OAuth"""
    if not settings.linkedin_client_id:
        raise HTTPException(status_code=501, detail="LinkedIn OAuth not configured")
    
    redirect_uri = "http://localhost:3000/auth/linkedin/callback"
    linkedin_url = f"https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id={settings.linkedin_client_id}&redirect_uri={redirect_uri}&scope=r_liteprofile%20r_emailaddress"
    
    return {"auth_url": linkedin_url}

@app.get("/auth/github")
async def github_auth():
    """Redirect to GitHub OAuth"""
    if not settings.github_client_id:
        raise HTTPException(status_code=501, detail="GitHub OAuth not configured")
    
    redirect_uri = "http://localhost:3000/auth/github/callback"
    github_url = f"https://github.com/login/oauth/authorize?client_id={settings.github_client_id}&redirect_uri={redirect_uri}&scope=user:email"
    
    return {"auth_url": github_url}

@app.post("/upload-resume", response_model=StudentProfileResponse)
async def upload_resume(
    background_tasks: BackgroundTasks,
    resume: UploadFile = File(...),
    student_name: str = None,
    student_email: EmailStr = None,
    student_phone: Optional[str] = None,
    student_location: Optional[str] = None,
    db: SessionLocal = Depends(get_db)
):
    """
    Upload and parse student resume, extract skills and create profile
    """
    try:
        logger.info(f"Processing resume upload for {student_email}")
        
        # Validate file
        if not file_handler.validate_file(resume):
            raise HTTPException(status_code=400, detail="Invalid file format")
        
        # Save uploaded file
        file_path = await file_handler.save_upload(resume)
        
        # Parse resume content
        resume_text = await resume_parser.extract_text(file_path)
        
        # Extract skills using AI
        extracted_skills = await skill_extractor.extract_skills(resume_text)
        
        # Analyze experience level
        experience_analysis = await skill_extractor.analyze_experience(resume_text)
        
        # Extract education and interests
        education_info = await skill_extractor.extract_education(resume_text)
        interests = await skill_extractor.extract_interests(resume_text)
        
        # Create student profile in database
        student_data = {
            "name": student_name,
            "email": student_email,
            "phone": student_phone,
            "location": student_location,
            "resume_text": resume_text,
            "extracted_skills": extracted_skills,
            "experience_level": experience_analysis.get("level", "Entry"),
            "education": education_info,
            "interests": interests,
            "created_at": datetime.now()
        }
        
        # Save to database (mock implementation)
        student_id = f"student_{datetime.now().timestamp()}"
        
        # Background task for additional processing
        background_tasks.add_task(
            process_student_profile_background, 
            student_id, 
            resume_text
        )
        
        # Clean up uploaded file
        os.remove(file_path)
        
        return StudentProfileResponse(
            student_id=student_id,
            message="Resume processed successfully",
            extracted_skills=extracted_skills,
            experience_level=experience_analysis.get("level", "Entry"),
            education=education_info,
            interests=interests,
            processing_status="completed"
        )
        
    except Exception as e:
        logger.error(f"Error processing resume: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Resume processing failed: {str(e)}")

@app.post("/recommend/{student_id}", response_model=RecommendationResponse)
async def generate_recommendations(
    student_id: str,
    filters: Optional[RecommendationFilters] = None,
    db: SessionLocal = Depends(get_db)
):
    """
    Generate AI-powered internship recommendations for a student
    """
    try:
        logger.info(f"Generating recommendations for student {student_id}")
        
        # Get student profile (mock data for demo)
        student_profile = await get_student_profile_mock(student_id)
        
        if not student_profile:
            raise HTTPException(status_code=404, detail="Student profile not found")
        
        # Load internship dataset
        internships_data = await recommendation_engine.load_internships()
        
        # Generate recommendations using ML
        recommendations = await recommendation_engine.generate_recommendations(
            student_profile=student_profile,
            internships=internships_data,
            filters=filters
        )
        
        # Generate insights using GenAI
        insights = await genai_assistant.generate_career_insights(
            student_profile=student_profile,
            recommendations=recommendations
        )
        
        # Enhance recommendations with AI explanations
        enhanced_recommendations = []
        for rec in recommendations:
            explanation = await genai_assistant.explain_recommendation(
                student_profile, rec
            )
            rec["explanation"] = explanation
            enhanced_recommendations.append(rec)
        
        return RecommendationResponse(
            student_id=student_id,
            recommendations=enhanced_recommendations,
            student_profile=student_profile,
            matching_insights=insights,
            total_matches=len(enhanced_recommendations),
            generated_at=datetime.now().isoformat()
        )
        
    except Exception as e:
        logger.error(f"Error generating recommendations: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Recommendation generation failed: {str(e)}")

@app.get("/student/{student_id}", response_model=StudentProfileResponse)
async def get_student_profile(student_id: str, db: SessionLocal = Depends(get_db)):
    """Get student profile by ID"""
    try:
        profile = await get_student_profile_mock(student_id)
        if not profile:
            raise HTTPException(status_code=404, detail="Student not found")
        return profile
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/internships", response_model=InternshipListResponse)
async def get_internships(
    skip: int = 0,
    limit: int = 50,
    location: Optional[str] = None,
    skills: Optional[str] = None,
    job_type: Optional[str] = None
):
    """Get paginated list of internships with filters"""
    try:
        internships = await recommendation_engine.get_filtered_internships(
            skip=skip,
            limit=limit,
            location=location,
            skills=skills.split(",") if skills else None,
            job_type=job_type
        )
        
        return InternshipListResponse(
            internships=internships,
            total_count=len(internships),
            skip=skip,
            limit=limit
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/track-application")
async def track_application(
    application: ApplicationTrack,
    db: SessionLocal = Depends(get_db)
):
    """Track student application to internship"""
    try:
        # Save application tracking (mock implementation)
        tracking_id = f"app_{datetime.now().timestamp()}"
        
        return {
            "tracking_id": tracking_id,
            "student_id": application.student_id,
            "internship_id": application.internship_id,
            "status": "tracked",
            "applied_at": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/chat/career-advice")
async def get_career_advice(
    query: CareerAdviceQuery,
    db: SessionLocal = Depends(get_db)
):
    """Get AI-powered career advice"""
    try:
        advice = await genai_assistant.get_career_advice(
            student_profile=query.student_profile,
            question=query.question
        )
        
        return {
            "advice": advice,
            "timestamp": datetime.now().isoformat(),
            "confidence": 0.95
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/cold-emails/send")
async def send_cold_emails(
    email_data: dict,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Send cold emails to HR contacts"""
    try:
        # Mock email sending (replace with actual email service)
        logger.info(f"Sending cold emails for user {current_user.email}")
        
        # Save email campaign to database
        from app.models.database import EmailCampaign
        campaign = EmailCampaign(
            user_id=current_user.id,
            campaign_name=f"Campaign {datetime.now().strftime('%Y-%m-%d %H:%M')}",
            email_template=email_data.get('template', ''),
            recipients=email_data.get('recipients', []),
            sent_count=len(email_data.get('recipients', [])),
            status="sent",
            sent_at=datetime.utcnow()
        )
        db.add(campaign)
        db.commit()
        
        return {
            "success": True,
            "message": f"Successfully sent {len(email_data.get('recipients', []))} emails",
            "campaign_id": campaign.id
        }
        
    except Exception as e:
        logger.error(f"Error sending cold emails: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send emails")

@app.get("/cold-emails/campaigns")
async def get_email_campaigns(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's email campaigns"""
    try:
        from app.models.database import EmailCampaign
        campaigns = db.query(EmailCampaign).filter(EmailCampaign.user_id == current_user.id).all()
        
        return [
            {
                "id": campaign.id,
                "name": campaign.campaign_name,
                "sent_count": campaign.sent_count,
                "status": campaign.status,
                "created_at": campaign.created_at.isoformat(),
                "recipients": campaign.recipients
            }
            for campaign in campaigns
        ]
        
    except Exception as e:
        logger.error(f"Error getting campaigns: {str(e)}")
        return []

@app.get("/hr-contacts")
async def get_hr_contacts():
    """Get HR contacts database"""
    try:
        # Mock HR contacts (in production, this would come from database)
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
        
    except Exception as e:
        logger.error(f"Error getting HR contacts: {str(e)}")
        return []

# Background task functions
async def process_student_profile_background(student_id: str, resume_text: str):
    """Background processing for additional profile analysis"""
    try:
        # Additional ML processing
        logger.info(f"Background processing for student {student_id}")
        
        # Generate skill recommendations
        skill_recommendations = await skill_extractor.recommend_skills(resume_text)
        
        # Analyze career trajectory
        career_analysis = await genai_assistant.analyze_career_path(resume_text)
        
        # Update profile with additional insights
        logger.info(f"Background processing completed for {student_id}")
        
    except Exception as e:
        logger.error(f"Background processing error: {str(e)}")

# Mock data function (replace with actual database queries)
async def get_student_profile_mock(student_id: str):
    """Mock student profile data"""
    return {
        "student_id": student_id,
        "name": "Demo Student",
        "email": "demo@student.com",
        "extracted_skills": ["React", "JavaScript", "Python", "Machine Learning", "CSS", "HTML", "Git"],
        "experience_level": "Intermediate",
        "interests": ["Frontend Development", "AI/ML", "Web Development"],
        "education": "Computer Science Engineering",
        "location": "Bangalore, India"
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )