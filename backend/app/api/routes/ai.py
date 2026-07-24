"""AI Features API routes."""

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from ...db.database import get_db
from ...models import Resume, JobDescription
from ...services.ai_service import AIService
from ...services.job_analyzer import JobDescriptionAnalyzer
from ...core.security import get_current_user

router = APIRouter(prefix="/ai", tags=["AI Features"])
ai_service = AIService()


class ResumeIdRequest(BaseModel):
    """Resume ID request."""
    resume_id: int


class JobMatchRequest(BaseModel):
    """Job match request."""
    resume_id: int
    job_id: int


class CoverLetterRequest(BaseModel):
    """Cover letter request."""
    resume_id: int
    job_id: int
    company_name: str
    role: str


@router.post("/suggestions")
async def get_suggestions(
    request: ResumeIdRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get AI suggestions for resume improvement."""
    user_id = int(current_user["user_id"])

    resume = db.query(Resume).filter(
        Resume.id == request.resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    suggestions = ai_service.generate_suggestions(resume.parsed_data)
    return suggestions


@router.post("/interview-prep")
async def get_interview_prep(
    request: ResumeIdRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get interview preparation content."""
    user_id = int(current_user["user_id"])

    resume = db.query(Resume).filter(
        Resume.id == request.resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    interview_prep = ai_service.generate_interview_questions(resume.parsed_data)
    return interview_prep


@router.post("/career-roadmap")
async def get_career_roadmap(
    request: ResumeIdRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get AI-generated career roadmap."""
    user_id = int(current_user["user_id"])

    resume = db.query(Resume).filter(
        Resume.id == request.resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    roadmap = ai_service.generate_career_roadmap(resume.parsed_data)
    return roadmap


@router.post("/cover-letter")
async def generate_cover_letter(
    request: CoverLetterRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Generate AI cover letter."""
    user_id = int(current_user["user_id"])

    resume = db.query(Resume).filter(
        Resume.id == request.resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    job_desc = db.query(JobDescription).filter(
        JobDescription.id == request.job_id,
        JobDescription.user_id == user_id
    ).first()

    if not job_desc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job description not found"
        )

    cover_letter = ai_service.generate_cover_letter(
        resume.parsed_data,
        job_desc.description,
        request.company_name,
        request.role
    )

    return {
        "cover_letter": cover_letter,
    }


@router.post("/strengths-weaknesses")
async def analyze_strengths_weaknesses(
    request: ResumeIdRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get AI analysis of resume strengths and weaknesses."""
    user_id = int(current_user["user_id"])

    resume = db.query(Resume).filter(
        Resume.id == request.resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    analysis = ai_service.analyze_resume_strengths_and_weaknesses(resume.parsed_data)
    return analysis
