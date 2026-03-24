from sqlalchemy import Column, Integer, String, DateTime
from backend.databases.db import Base
from datetime import datetime

class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)

    role = Column(String, nullable=False)  # student / parent

    email = Column(String, unique=True, index=True)

    password_hash = Column(String, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)