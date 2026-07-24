"""Alembic configuration."""

from sqlalchemy import pool
from alembic import config as alembic_config
import os


def get_alembic_config() -> alembic_config.Config:
    """Get Alembic configuration."""
    config = alembic_config.Config()
    config.set_main_option("sqlalchemy.url", os.getenv("DATABASE_URL", "postgresql://localhost/ai_resume_analyzer"))
    return config
