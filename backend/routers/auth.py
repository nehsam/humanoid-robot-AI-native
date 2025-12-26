from fastapi import APIRouter, HTTPException, status, Header
from pydantic import BaseModel, EmailStr
from typing import List, Optional
import logging
import secrets
import bcrypt
import jwt
from datetime import datetime, timedelta
import os

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

SECRET_KEY = os.getenv("JWT_SECRET")
if not SECRET_KEY:
    # Generate a secure random fallback for local development, but warn strongly.
    SECRET_KEY = secrets.token_urlsafe(48)
    logging.warning(
        "JWT_SECRET not set in environment; using a generated temporary secret. "
        "Set JWT_SECRET in your environment for persistent and secure tokens."
    )
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_DAYS = 30

# In-memory storage (replace with database in production)
users_db = {}

class SignupRequest(BaseModel):
    email: EmailStr
    password: str
    software_background: str  # beginner, intermediate, expert
    hardware_background: str  # none, hobbyist, professional
    robotics_experience: Optional[str] = ""
    programming_languages: List[str] = []

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class AuthResponse(BaseModel):
    access_token: str
    token_type: str
    user: dict

def create_access_token(email: str) -> str:
    """Create JWT token"""
    expire = datetime.utcnow() + timedelta(days=ACCESS_TOKEN_EXPIRE_DAYS)
    to_encode = {
        "sub": email,
        "exp": expire,
        "iat": datetime.utcnow()
    }
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

@router.post("/signup", response_model=AuthResponse)
async def signup(data: SignupRequest):
    """Register new user with background profile"""
    
    # Check if user already exists
    if data.email in users_db:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password
    password_hash = bcrypt.hashpw(
        data.password.encode('utf-8'),
        bcrypt.gensalt()
    ).decode('utf-8')
    
    # Store user
    users_db[data.email] = {
        "email": data.email,
        "password_hash": password_hash,
        "software_background": data.software_background,
        "hardware_background": data.hardware_background,
        "robotics_experience": data.robotics_experience,
        "programming_languages": data.programming_languages,
        "created_at": datetime.utcnow().isoformat()
    }
    
    # Create token
    token = create_access_token(data.email)
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "email": data.email,
            "software_background": data.software_background,
            "hardware_background": data.hardware_background
        }
    }

@router.post("/login", response_model=AuthResponse)
async def login(data: LoginRequest):
    """Authenticate existing user"""
    
    # Check if user exists
    user = users_db.get(data.email)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Verify password
    if not bcrypt.checkpw(
        data.password.encode('utf-8'),
        user["password_hash"].encode('utf-8')
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Create token
    token = create_access_token(data.email)
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "email": user["email"],
            "software_background": user["software_background"],
            "hardware_background": user["hardware_background"]
        }
    }

@router.get("/me")
async def get_current_user(authorization: Optional[str] = Header(None)):
    """Get current user profile from Bearer token in Authorization header"""
    if not authorization:
        raise HTTPException(status_code=401, detail="Authorization header missing")

    parts = authorization.split()
    if len(parts) != 2 or parts[0].lower() != "bearer":
        raise HTTPException(status_code=401, detail="Invalid authorization header")

    token = parts[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email = payload.get("sub")

        user = users_db.get(email)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        return {
            "email": user["email"],
            "software_background": user["software_background"],
            "hardware_background": user["hardware_background"],
            "robotics_experience": user["robotics_experience"]
        }
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

@router.get("/test")
async def test_auth():
    """Test endpoint"""
    return {"message": "Auth router is working!", "users_count": len(users_db)}