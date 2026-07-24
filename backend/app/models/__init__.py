"""Database models."""

from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, Float, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime, timezone

from ..db.database import Base


class User(Base):
    """User model."""
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    username = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255))
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=datetime.now(timezone.utc), onupdate=datetime.now(timezone.utc))

    # Relationships
    resumes = relationship("Resume", back_populates="user")
    reports = relationship("Report", back_populates="user")
    job_descriptions = relationship("JobDescription", back_populates="user")
    activity_logs = relationship("ActivityLog", back_populates="user")


class Resume(Base):
    """Resume model."""
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    filename = Column(String(255), nullable=False)
    original_filename = Column(String(255), nullable=False)
    file_path = Column(String(500), nullable=False)
    file_type = Column(String(10), nullable=False)  # pdf, docx
    file_size = Column(Integer)  # in bytes
    
    # Parsed resume data
    parsed_data = Column(JSON)  # Contains all extracted information
    
    # ATS Score
    ats_score = Column(Float, default=0.0)
    ats_details = Column(JSON)  # Contains detailed scoring breakdown
    
    # Summary
    summary = Column(Text)
    strengths = Column(JSON)  # List of strengths
    weaknesses = Column(JSON)  # List of weaknesses
    suggestions = Column(JSON)  # List of suggestions
    
    created_at = Column(DateTime, default=datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=datetime.now(timezone.utc), onupdate=datetime.now(timezone.utc))

    # Relationships
    user = relationship("User", back_populates="resumes")
    reports = relationship("Report", back_populates="resume")


class Report(Base):
    """Report model."""
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False)
    job_description_id = Column(Integer, ForeignKey("job_descriptions.id"), nullable=True)
    
    # Report data
    report_type = Column(String(50))  # full_analysis, job_match, etc.
    report_data = Column(JSON)  # Contains all report details
    pdf_path = Column(String(500))  # Path to generated PDF
    
    created_at = Column(DateTime, default=datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=datetime.now(timezone.utc), onupdate=datetime.now(timezone.utc))

    # Relationships
    user = relationship("User", back_populates="reports")
    resume = relationship("Resume", back_populates="reports")
    job_description = relationship("JobDescription", back_populates="reports")


class JobDescription(Base):
    """Job Description model."""
    __tablename__ = "job_descriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    title = Column(String(255), nullable=False)
    company = Column(String(255))
    description = Column(Text, nullable=False)
    
    # Analysis data
    required_skills = Column(JSON)  # Extracted skills
    required_keywords = Column(JSON)  # Extracted keywords
    required_experience_years = Column(Float)
    required_education = Column(JSON)
    
    created_at = Column(DateTime, default=datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=datetime.now(timezone.utc), onupdate=datetime.now(timezone.utc))

    # Relationships
    user = relationship("User", back_populates="job_descriptions")
    reports = relationship("Report", back_populates="job_description")


class InterviewQuestion(Base):
    """Interview Questions model."""
    __tablename__ = "interview_questions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False)
    
    question_type = Column(String(50))  # hr, technical, project, situational
    question = Column(Text, nullable=False)
    answer_tips = Column(JSON)  # Tips and guidance for answering
    sample_answer = Column(Text)
    
    created_at = Column(DateTime, default=datetime.now(timezone.utc))

    # Relationships
    user = relationship("User", foreign_keys=[user_id])
    resume = relationship("Resume", foreign_keys=[resume_id])


class ActivityLog(Base):
    """Activity Log model."""
    __tablename__ = "activity_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    action = Column(String(100))  # upload_resume, generate_report, etc.
    description = Column(Text)
    log_metadata = Column("metadata", JSON)
    
    created_at = Column(DateTime, default=datetime.now(timezone.utc))

    # Relationships
    user = relationship("User", back_populates="activity_logs")
