"""Configuration settings for the application."""

from typing import List
from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    """Application settings."""

    # Project
    PROJECT_NAME: str = "AI Resume Analyzer & ATS Score Checker"
    API_V1_STR: str = "/api/v1"
    DEBUG: bool = True

    # Database (uses SQLite for local dev, switch to PostgreSQL for production)
    DATABASE_URL: str = "sqlite:///./data/app.db"

    # JWT
    SECRET_KEY: str = "change-me-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # API Keys
    GEMINI_API_KEY: str = ""

    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:8000",
    ]

    # File Upload
    MAX_UPLOAD_SIZE_MB: int = 10
    UPLOAD_DIR: str = "uploads"
    ALLOWED_FILE_TYPES: List[str] = ["pdf", "docx"]

    # Redis
    REDIS_URL: str = "redis://localhost:6379"

    class Config:
        """Configuration class."""
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    """Get application settings."""
    return Settings()
