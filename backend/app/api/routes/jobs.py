"""Job Description API routes."""

from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from ...db.database import get_db
from ...models import JobDescription, Resume
from ...schemas import JobDescriptionCreate, JobDescriptionResponse
from ...services.job_analyzer import JobDescriptionAnalyzer, ResumeJobMatcher
from ...core.security import get_current_user

router = APIRouter(prefix="/jobs", tags=["Job Descriptions"])


class JobAnalysisRequest(BaseModel):
    """Job analysis request."""
    title: str
    company: str
    description: str


@router.post("/analyze")
async def analyze_job_description(
    job_data: JobAnalysisRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Analyze job description and save."""
    user_id = int(current_user["user_id"])

    # Analyze job description
    analysis = JobDescriptionAnalyzer.analyze_job_description(
        job_data.description,
        job_data.title,
        job_data.company
    )

    # Save to database
    job_desc = JobDescription(
        user_id=user_id,
        title=job_data.title,
        company=job_data.company,
        description=job_data.description,
        required_skills=analysis["skills"],
        required_keywords=analysis["keywords"],
        required_experience_years=analysis["required_experience_years"],
        required_education=analysis["required_education"],
    )

    db.add(job_desc)
    db.commit()
    db.refresh(job_desc)

    return {
        "id": job_desc.id,
        "title": job_desc.title,
        "company": job_desc.company,
        "analysis": analysis,
    }


@router.get("/", response_model=List[JobDescriptionResponse])
async def list_job_descriptions(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 10
):
    """List user's job descriptions."""
    user_id = int(current_user["user_id"])
    jobs = db.query(JobDescription).filter(
        JobDescription.user_id == user_id
    ).offset(skip).limit(limit).all()
    return jobs


@router.delete("/{job_id}")
async def delete_job_description(
    job_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete job description."""
    user_id = int(current_user["user_id"])
    job_desc = db.query(JobDescription).filter(
        JobDescription.id == job_id,
        JobDescription.user_id == user_id
    ).first()

    if not job_desc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job description not found"
        )

    db.delete(job_desc)
    db.commit()

    return {"message": "Job description deleted successfully"}


class JobMatchRequest(BaseModel):
    """Job match request."""
    resume_id: int
    job_id: int


@router.post("/match")
async def match_resume_with_job(
    match_request: JobMatchRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Match resume with job description."""
    user_id = int(current_user["user_id"])

    # Get resume
    resume = db.query(Resume).filter(
        Resume.id == match_request.resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    # Get job description
    job_desc = db.query(JobDescription).filter(
        JobDescription.id == match_request.job_id,
        JobDescription.user_id == user_id
    ).first()

    if not job_desc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job description not found"
        )

    # Analyze job description
    job_analysis = JobDescriptionAnalyzer.analyze_job_description(
        job_desc.description,
        job_desc.title,
        job_desc.company
    )

    # Match resume with job
    match_result = ResumeJobMatcher.match_resume_with_job(
        resume.parsed_data,
        job_analysis
    )

    return {
        "resume_id": resume.id,
        "job_id": job_desc.id,
        "match_result": match_result,
    }
