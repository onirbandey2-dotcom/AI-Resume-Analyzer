"""Main FastAPI application."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi import Request
import os
import logging
import traceback

from .core.config import get_settings
from .api.routes import auth, resumes, jobs, ai
from .db.database import engine, Base

logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
logger = logging.getLogger(__name__)

settings = get_settings()

# Create database tables (gracefully handle missing DB)
try:
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables created successfully")
except Exception as e:
    logger.warning(f"Could not connect to database: {e}")
    logger.warning("App will start but database-dependent endpoints will fail.")

# Create FastAPI app
app = FastAPI(
    title=settings.PROJECT_NAME,
    description="AI Resume Analyzer & ATS Score Checker API",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Catch all unhandled exceptions and return detailed error info."""
    logger.error(f"Unhandled exception for {request.method} {request.url}: {exc}")
    logger.error(traceback.format_exc())
    return JSONResponse(
        status_code=500,
        content={"detail": f"Internal Server Error: {str(exc)}"}
    )

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(resumes.router, prefix=settings.API_V1_STR)
app.include_router(jobs.router, prefix=settings.API_V1_STR)
app.include_router(ai.router, prefix=settings.API_V1_STR)


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "AI Resume Analyzer & ATS Score Checker API",
        "version": "1.0.0",
        "docs": "/api/docs",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


@app.get("/api")
async def api_info():
    """API information."""
    return {
        "name": settings.PROJECT_NAME,
        "version": "1.0.0",
        "api_version": settings.API_V1_STR,
        "endpoints": {
            "auth": f"{settings.API_V1_STR}/auth",
            "resumes": f"{settings.API_V1_STR}/resumes",
            "jobs": f"{settings.API_V1_STR}/jobs",
            "ai": f"{settings.API_V1_STR}/ai",
        }
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG
    )

