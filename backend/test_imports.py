"""Test imports and start server."""
try:
    from fastapi import FastAPI
    print("FastAPI: OK")
except Exception as e:
    print(f"FastAPI: FAIL - {e}")

try:
    from sqlalchemy import create_engine
    print("SQLAlchemy: OK")
except Exception as e:
    print(f"SQLAlchemy: FAIL - {e}")

try:
    from passlib.context import CryptContext
    print("passlib: OK")
except Exception as e:
    print(f"passlib: FAIL - {e}")

try:
    from jose import jwt
    print("python-jose: OK")
except Exception as e:
    print(f"python-jose: FAIL - {e}")

try:
    from pydantic import EmailStr
    print("pydantic[EmailStr]: OK")
except Exception as e:
    print(f"pydantic[EmailStr]: FAIL - {e}")

try:
    import bcrypt
    print(f"bcrypt: OK (version {bcrypt.__version__})")
except Exception as e:
    print(f"bcrypt: FAIL - {e}")

print("\nAll import checks complete.")

