"""Utility functions."""

import os
from pathlib import Path
from typing import Optional


def ensure_upload_dir(upload_dir: str = "uploads") -> str:
    """Ensure upload directory exists."""
    Path(upload_dir).mkdir(parents=True, exist_ok=True)
    return upload_dir


def get_file_extension(filename: str) -> str:
    """Get file extension."""
    return Path(filename).suffix.lower().lstrip('.')


def is_allowed_file(filename: str, allowed_extensions: list) -> bool:
    """Check if file extension is allowed."""
    ext = get_file_extension(filename)
    return ext in allowed_extensions


def generate_unique_filename(original_filename: str, user_id: int) -> str:
    """Generate unique filename."""
    import uuid
    name = Path(original_filename).stem
    ext = get_file_extension(original_filename)
    unique_name = f"{user_id}_{uuid.uuid4().hex[:8]}_{name}.{ext}"
    return unique_name


def safe_filename(filename: str) -> str:
    """Generate safe filename."""
    import re
    # Remove invalid characters
    filename = re.sub(r'[^\w\s.-]', '', filename)
    # Replace spaces with underscores
    filename = re.sub(r'\s+', '_', filename)
    return filename
