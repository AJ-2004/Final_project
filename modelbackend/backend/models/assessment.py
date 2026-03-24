from sqlalchemy import Column, Integer, Float, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from backend.databases.db import Base

class Assessment(Base):

    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    probability = Column(Float)

    risk_level = Column(String)

    report_path = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)