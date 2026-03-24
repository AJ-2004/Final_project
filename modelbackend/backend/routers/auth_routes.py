from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.databases.db import get_db
from backend.schemas.userschema import UserCreate, UserLogin
from backend.services.auth_service import create_user, authenticate_user

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    return create_user(db, user)


@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    return authenticate_user(db, user.email, user.password)