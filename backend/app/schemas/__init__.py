"""Pydantic schemas for request/response validation."""

from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime


# ==================== User Schemas ====================

class UserBase(BaseModel):
    """Base user schema."""
    email: EmailStr
    username: str
    full_name: Optional[str] = None


class UserCreate(UserBase):
    """User creation schema."""
    password: str = Field(..., min_length=8)


class UserLogin(BaseModel):
    """User login schema."""
    email: EmailStr
    password: str


class UserPasswordReset(BaseModel):
    """User password reset schema."""
    email: EmailStr


class UserPasswordResetConfirm(BaseModel):
    """User password reset confirmation schema."""
    token: str
    new_password: str = Field(..., min_length=8)


class UserChangePassword(BaseModel):
    """User change password schema."""
    old_password: str
    new_password: str = Field(..., min_length=8)


class UserResponse(UserBase):
    """User response schema."""
    id: int
    is_active: bool
    is_verified: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ==================== Authentication Schemas ====================

class TokenResponse(BaseModel):
    """Token response schema."""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class TokenRefresh(BaseModel):
    """Token refresh schema."""
    refresh_token: str


# ==================== Resume Schemas ====================

class ResumeDataBase(BaseModel):
    """Base resume data schema."""
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None
    portfolio: Optional[str] = None
    education: List[Dict[str, Any]] = []
    skills: List[str] = []
    experience: List[Dict[str, Any]] = []
    projects: List[Dict[str, Any]] = []
    certifications: List[Dict[str, Any]] = []
    achievements: List[str] = []


class ResumeUpload(BaseModel):
    """Resume upload schema."""
    filename: str


class ResumeResponse(BaseModel):
    """Resume response schema."""
    id: int
    user_id: int
    filename: str
    original_filename: str
    file_type: str
    ats_score: float
    summary: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ResumeDetailResponse(ResumeResponse):
    """Detailed resume response schema."""
    parsed_data: Optional[Dict[str, Any]]
    ats_details: Optional[Dict[str, Any]]
    strengths: Optional[List[str]]
    weaknesses: Optional[List[str]]
    suggestions: Optional[List[str]]


# ==================== ATS Analysis Schemas ====================

class ATSScoringBreakdown(BaseModel):
    """ATS scoring breakdown schema."""
    formatting: Dict[str, Any]
    skills: Dict[str, Any]
    experience: Dict[str, Any]
    projects: Dict[str, Any]
    education: Dict[str, Any]
    contact_info: Dict[str, Any]
    readability: Dict[str, Any]
    total_score: float


class ATSAnalysisResponse(BaseModel):
    """ATS analysis response schema."""
    resume_id: int
    ats_score: float
    scoring_breakdown: ATSScoringBreakdown
    strengths: List[str]
    weaknesses: List[str]
    suggestions: List[str]


# ==================== Job Description Schemas ====================

class JobDescriptionCreate(BaseModel):
    """Job description creation schema."""
    title: str
    company: Optional[str] = None
    description: str


class JobDescriptionResponse(BaseModel):
    """Job description response schema."""
    id: int
    title: str
    company: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# ==================== Job Match Schemas ====================

class JobMatchAnalysis(BaseModel):
    """Job match analysis schema."""
    resume_id: int
    job_description_id: int
    matching_skills: List[Dict[str, Any]]
    missing_skills: List[Dict[str, Any]]
    missing_keywords: List[str]
    keyword_match_percentage: float
    experience_match: Dict[str, Any]
    education_match: Dict[str, Any]
    overall_fit_percentage: float
    recommendations: List[str]


# ==================== AI Features Schemas ====================

class ResumeSummaryRequest(BaseModel):
    """Resume summary request schema."""
    resume_id: int


class ResumeSummaryResponse(BaseModel):
    """Resume summary response schema."""
    summary: str
    key_highlights: List[str]


class SuggestionsRequest(BaseModel):
    """Suggestions request schema."""
    resume_id: int
    job_description_id: Optional[int] = None


class SuggestionsResponse(BaseModel):
    """Suggestions response schema."""
    professional_suggestions: List[str]
    project_improvements: List[str]
    bullet_point_rewrites: Dict[str, List[str]]
    grammar_corrections: List[Dict[str, Any]]
    action_verb_suggestions: List[Dict[str, Any]]


class CareerRoadmapResponse(BaseModel):
    """Career roadmap response schema."""
    current_role: str
    next_roles: List[str]
    required_skills: List[str]
    recommended_certifications: List[str]
    suggested_projects: List[str]
    suggested_courses: List[str]
    suitable_job_roles: List[Dict[str, str]]
    salary_estimate: Dict[str, Any]


class InterviewPrepRequest(BaseModel):
    """Interview preparation request schema."""
    resume_id: int
    job_description_id: Optional[int] = None


class InterviewPrepResponse(BaseModel):
    """Interview preparation response schema."""
    hr_questions: List[Dict[str, Any]]
    technical_questions: List[Dict[str, Any]]
    project_questions: List[Dict[str, Any]]
    answer_tips: Dict[str, Any]


# ==================== Cover Letter Schemas ====================

class CoverLetterRequest(BaseModel):
    """Cover letter request schema."""
    resume_id: int
    job_description_id: int
    company_name: str
    role: str


class CoverLetterResponse(BaseModel):
    """Cover letter response schema."""
    cover_letter: str
    download_url: Optional[str] = None


# ==================== Report Schemas ====================

class ReportResponse(BaseModel):
    """Report response schema."""
    id: int
    resume_id: int
    job_description_id: Optional[int]
    report_type: str
    created_at: datetime
    download_url: Optional[str]

    class Config:
        from_attributes = True


# ==================== Dashboard Schemas ====================

class DashboardStatsResponse(BaseModel):
    """Dashboard statistics response schema."""
    total_resumes: int
    total_reports: int
    average_ats_score: float
    recent_resumes: List[ResumeResponse]
    recent_reports: List[ReportResponse]
