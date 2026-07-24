"""Check setup and test imports."""
import sys
print(f"Python version: {sys.version}")

# Test bcrypt
try:
    import bcrypt
    print(f"bcrypt version: {bcrypt.__version__}")
except Exception as e:
    print(f"bcrypt import failed: {e}")

# Test passlib with bcrypt
try:
    from passlib.context import CryptContext
    ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")
    h = ctx.hash("test123")
    print(f"passlib + bcrypt: OK - hash={h[:20]}...")
    assert ctx.verify("test123", h)
    print("passlib verify: OK")
except Exception as e:
    print(f"passlib + bcrypt FAILED: {e}")

# Test pydantic
try:
    from pydantic import BaseModel
    print("pydantic: OK")
except Exception as e:
    print(f"pydantic: {e}")

# Test SQLAlchemy
try:
    from sqlalchemy import create_engine
    from sqlalchemy.orm import declarative_base
    print("SQLAlchemy: OK")
except Exception as e:
    print(f"SQLAlchemy: {e}")

# Test JWT
try:
    from jose import jwt
    print("python-jose: OK")
except Exception as e:
    print(f"python-jose: {e}")

print("\nAll dependency checks complete.")
