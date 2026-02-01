"""
Database configuration and models
"""

from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text, Float, Boolean, JSON, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime
import os

# Database URL
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./aibir.db")

# Create engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class
Base = declarative_base()

# Database Models
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=False)
    password_hash = Column(String(255), nullable=False)
    phone = Column(String(20), nullable=True)
    location = Column(String(255), nullable=True)
    linkedin_profile = Column(String(500), nullable=True)
    github_profile = Column(String(500), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    student_profiles = relationship("StudentProfile", back_populates="user")
    applications = relationship("Application", back_populates="user")
    email_campaigns = relationship("EmailCampaign", back_populates="user")

class StudentProfile(Base):
    __tablename__ = "student_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    student_id = Column(String(100), unique=True, index=True, nullable=False)
    resume_text = Column(Text, nullable=True)
    extracted_skills = Column(JSON, nullable=True)  # List of skills
    experience_level = Column(String(50), nullable=True)
    interests = Column(JSON, nullable=True)  # List of interests
    education = Column(String(500), nullable=True)
    resume_summary = Column(Text, nullable=True)
    confidence_score = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="student_profiles")
    applications = relationship("Application", back_populates="student_profile")

class Internship(Base):
    __tablename__ = "internships"
    
    id = Column(Integer, primary_key=True, index=True)
    internship_id = Column(String(100), unique=True, index=True, nullable=False)
    title = Column(String(255), nullable=False)
    company = Column(String(255), nullable=False)
    company_logo = Column(String(500), nullable=True)
    location = Column(String(255), nullable=False)
    job_type = Column(String(50), nullable=False)  # Remote, On-site, Hybrid
    duration = Column(String(100), nullable=False)
    stipend = Column(String(100), nullable=False)
    required_skills = Column(JSON, nullable=False)  # List of skills
    description = Column(Text, nullable=False)
    requirements = Column(JSON, nullable=False)  # List of requirements
    benefits = Column(JSON, nullable=False)  # List of benefits
    apply_link = Column(String(500), nullable=False)
    posted_date = Column(DateTime, nullable=False)
    application_deadline = Column(DateTime, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    applications = relationship("Application", back_populates="internship")

class Application(Base):
    __tablename__ = "applications"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    student_profile_id = Column(Integer, ForeignKey("student_profiles.id"), nullable=False)
    internship_id = Column(Integer, ForeignKey("internships.id"), nullable=False)
    tracking_id = Column(String(100), unique=True, index=True, nullable=False)
    status = Column(String(50), default="applied")  # applied, reviewing, interviewed, accepted, rejected
    application_url = Column(String(500), nullable=True)
    notes = Column(Text, nullable=True)
    applied_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="applications")
    student_profile = relationship("StudentProfile", back_populates="applications")
    internship = relationship("Internship", back_populates="applications")

class EmailCampaign(Base):
    __tablename__ = "email_campaigns"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    campaign_name = Column(String(255), nullable=False)
    email_template = Column(Text, nullable=False)
    recipients = Column(JSON, nullable=False)  # List of HR contacts
    sent_count = Column(Integer, default=0)
    status = Column(String(50), default="draft")  # draft, sent, completed
    created_at = Column(DateTime, default=datetime.utcnow)
    sent_at = Column(DateTime, nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="email_campaigns")

class HRContact(Base):
    __tablename__ = "hr_contacts"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False)
    company = Column(String(255), nullable=False)
    position = Column(String(255), nullable=False)
    linkedin_profile = Column(String(500), nullable=True)
    response_rate = Column(Float, default=0.0)
    last_active = Column(String(100), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class MarketTrend(Base):
    __tablename__ = "market_trends"
    
    id = Column(Integer, primary_key=True, index=True)
    skill_name = Column(String(255), nullable=False)
    demand_score = Column(Float, nullable=False)
    growth_rate = Column(Float, nullable=False)
    average_salary = Column(Float, nullable=True)
    job_count = Column(Integer, nullable=False)
    trend_data = Column(JSON, nullable=True)  # Historical data
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)