"""
Pydantic schemas for request/response models
"""

from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any, Union
from datetime import datetime
from enum import Enum

class ExperienceLevel(str, Enum):
    ENTRY = "Entry"
    INTERMEDIATE = "Intermediate"
    EXPERIENCED = "Experienced"

class JobType(str, Enum):
    REMOTE = "Remote"
    ONSITE = "On-site"
    HYBRID = "Hybrid"

class ApplicationStatus(str, Enum):
    APPLIED = "applied"
    REVIEWING = "reviewing"
    INTERVIEWED = "interviewed"
    ACCEPTED = "accepted"
    REJECTED = "rejected"

# Request Models
class StudentCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    location: Optional[str] = Field(None, max_length=100)

class RecommendationFilters(BaseModel):
    location: Optional[str] = None
    job_type: Optional[JobType] = None
    min_match_percentage: Optional[int] = Field(None, ge=0, le=100)
    skills: Optional[List[str]] = None
    max_results: Optional[int] = Field(50, ge=1, le=100)

class ApplicationTrack(BaseModel):
    student_id: str
    internship_id: str
    application_url: Optional[str] = None

class CareerAdviceQuery(BaseModel):
    student_profile: Dict[str, Any]
    question: str = Field(..., min_length=10, max_length=500)

# Response Models
class SkillAnalysis(BaseModel):
    matched_skills: List[str]
    missing_skills: List[str]
    skill_match_percentage: float
    recommended_skills: List[str]

class InternshipRecommendation(BaseModel):
    internship_id: str
    title: str
    company: str
    company_logo: Optional[str] = None
    location: str
    job_type: JobType
    duration: str
    stipend: str
    match_percentage: float
    required_skills: List[str]
    matched_skills: List[str]
    missing_skills: List[str]
    explanation: str
    apply_link: str
    posted_date: str
    application_deadline: str
    description: str
    requirements: List[str]
    benefits: List[str]

class MarketInsights(BaseModel):
    total_matches_found: int
    top_skills_in_demand: List[str]
    skill_gaps: List[str]
    career_suggestions: List[str]
    market_trends: Dict[str, Any]
    salary_insights: Dict[str, Any]

class StudentProfile(BaseModel):
    student_id: str
    name: str
    email: EmailStr
    phone: Optional[str] = None
    location: Optional[str] = None
    extracted_skills: List[str]
    experience_level: ExperienceLevel
    interests: List[str]
    education: str
    resume_summary: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

class StudentProfileResponse(BaseModel):
    student_id: str
    message: str
    extracted_skills: List[str]
    experience_level: str
    education: str
    interests: List[str]
    processing_status: str
    confidence_score: Optional[float] = None

class RecommendationResponse(BaseModel):
    student_id: str
    recommendations: List[InternshipRecommendation]
    student_profile: Dict[str, Any]
    matching_insights: MarketInsights
    total_matches: int
    generated_at: str
    processing_time_ms: Optional[float] = None

class InternshipListResponse(BaseModel):
    internships: List[InternshipRecommendation]
    total_count: int
    skip: int
    limit: int
    filters_applied: Optional[Dict[str, Any]] = None

class CareerAdviceResponse(BaseModel):
    advice: str
    confidence: float
    related_resources: List[str]
    timestamp: str

class MarketTrendsResponse(BaseModel):
    trending_skills: List[Dict[str, Any]]
    industry_growth: Dict[str, float]
    salary_trends: Dict[str, Any]
    job_market_outlook: str
    generated_at: str

class APIResponse(BaseModel):
    success: bool
    message: str
    data: Optional[Dict[str, Any]] = None
    error: Optional[str] = None
    timestamp: str

# Database Models (SQLAlchemy will be defined separately)
class InternshipBase(BaseModel):
    title: str
    company: str
    location: str
    job_type: JobType
    duration: str
    stipend: str
    required_skills: List[str]
    description: str
    requirements: List[str]
    benefits: List[str]
    apply_link: str
    posted_date: datetime
    application_deadline: datetime
    is_active: bool = True

class ApplicationBase(BaseModel):
    student_id: str
    internship_id: str
    status: ApplicationStatus
    applied_at: datetime
    notes: Optional[str] = None