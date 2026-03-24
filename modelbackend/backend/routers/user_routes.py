from fastapi import APIRouter, Depends
from backend.utils.dependencies import get_current_user
from backend.models.user import User
from sqlalchemy.orm import Session
from backend.databases.db import get_db
from backend.models.assessment import Assessment

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/profile")
def get_profile(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "first_name": current_user.first_name, 
        "last_name": current_user.last_name,
        "email": current_user.email,
        "role": current_user.role
    }


@router.get("/history")
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    assessments = db.query(Assessment).filter(
        Assessment.user_id == current_user.id
    ).all()

    return assessments