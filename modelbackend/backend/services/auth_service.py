from sqlalchemy.orm import Session
from backend.models.user import User
from backend.utils.password_utils import hash_password, verify_password
from backend.utils.jwt_handler import create_access_token

def create_user(db: Session, user_data):

    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        return {"error": "Email already registered"}

    user = User(
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        role=user_data.role,
        email=user_data.email,
        password_hash=hash_password(user_data.password)
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return {"message": "User created successfully"}


def authenticate_user(db: Session, email: str, password: str):

    user = db.query(User).filter(User.email == email).first()

    if not user:
        return {"error": "User not found"}

    if not verify_password(password, user.password_hash):
        return {"error": "Invalid password"}

    token = create_access_token({"sub": str(user.id)})

    return {
        "access_token": token,
        "token_type": "bearer"
    }