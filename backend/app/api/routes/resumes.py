"""Resume API routes."""

import os
import json
from typing import List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.orm import Session
from ...db.database import get_db
from ...models import Resume, User
from ...schemas import ResumeResponse, ResumeDetailResponse, ATSAnalysisResponse
from ...services.resume_parser import ResumeParser
from ...services.ats_scorer import ATSScorer
from ...services.ai_service import AIService
from ...core.security import get_current_user
from ...core.config import get_settings
from ...utils import ensure_upload_dir, is_allowed_file, generate_unique_filename

router = APIRouter(prefix="/resumes", tags=["Resumes"])
settings = get_settings()
upload_dir = ensure_upload_dir(settings.UPLOAD_DIR)


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Upload and parse resume."""
    user_id = int(current_user["user_id"])

    # Validate file type
    file_ext = file.filename.split(".")[-1].lower() if "." in file.filename else ""
    if not is_allowed_file(file.filename, settings.ALLOWED_FILE_TYPES):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File type not allowed. Allowed types: {', '.join(settings.ALLOWED_FILE_TYPES)}"
        )

    # Save file
    unique_filename = generate_unique_filename(file.filename, user_id)
    file_path = os.path.join(upload_dir, unique_filename)

    os.makedirs(upload_dir, exist_ok=True)
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)

    try:
        # Parse resume
        parsed_data = ResumeParser.parse_resume(file_path, file_ext)

        # Calculate ATS score
        ats_result = ATSScorer.calculate_ats_score(parsed_data)

        # Generate AI summary
        ai_service = AIService()
        summary = ai_service.generate_resume_summary(parsed_data)

        # Save to database
        resume = Resume(
            user_id=user_id,
            filename=unique_filename,
            original_filename=file.filename,
            file_path=file_path,
            file_type=file_ext,
            file_size=len(content),
            parsed_data=parsed_data,
            ats_score=ats_result["ats_score"],
            ats_details=ats_result["details"],
            summary=summary,
            strengths=ats_result["strengths"],
            weaknesses=ats_result["weaknesses"],
        )

        db.add(resume)
        db.commit()
        db.refresh(resume)

        return {
            "id": resume.id,
            "filename": resume.original_filename,
            "ats_score": resume.ats_score,
            "summary": resume.summary,
            "message": "Resume uploaded and analyzed successfully"
        }

    except Exception as e:
        # Clean up file if parsing failed
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error processing resume: {str(e)}"
        )


@router.get("/", response_model=List[ResumeResponse])
async def list_resumes(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 10
):
    """List user's resumes."""
    user_id = int(current_user["user_id"])
    resumes = db.query(Resume).filter(Resume.user_id == user_id).offset(skip).limit(limit).all()
    return resumes


@router.get("/{resume_id}", response_model=ResumeDetailResponse)
async def get_resume(
    resume_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get resume details."""
    user_id = int(current_user["user_id"])
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    return resume


@router.delete("/{resume_id}")
async def delete_resume(
    resume_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete resume."""
    user_id = int(current_user["user_id"])
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    # Delete file
    if os.path.exists(resume.file_path):
        os.remove(resume.file_path)

    # Delete from database
    db.delete(resume)
    db.commit()

    return {"message": "Resume deleted successfully"}


@router.get("/{resume_id}/ats-analysis")
async def get_ats_analysis(
    resume_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get detailed ATS analysis."""
    user_id = int(current_user["user_id"])
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == user_id
    ).first()

    if not resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Resume not found"
        )

    return {
        "resume_id": resume.id,
        "ats_score": resume.ats_score,
        "scoring_breakdown": resume.ats_details,
        "strengths": resume.strengths,
        "weaknesses": resume.weaknesses,
        "suggestions": resume.suggestions,
    }
