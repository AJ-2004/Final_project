from pydantic import BaseModel
from typing import List

class AssessmentRequest(BaseModel):
    features: List[float]

class AssessmentResponse(BaseModel):
    probability: float
    risk_level: str
    behaviour_findings: List[str]