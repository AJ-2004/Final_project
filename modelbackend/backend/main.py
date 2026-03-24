from fastapi import FastAPI, UploadFile, File, Depends
from sqlalchemy.orm import Session
from backend.schemas.assessment_schema import AssessmentRequest, AssessmentResponse
from backend.model_loader import load_model
from backend.config import THRESHOLD
from src.assessment.assessment_engine import assess_child
import pandas as pd
import shutil
import os
from src.pipeline.full_pipeline import run_full_pipeline
from fastapi.responses import FileResponse
from src.reporting.report_generator import generate_ai_report
import uuid
from backend.databases.db import Base, engine, get_db
from backend.utils.dependencies import get_current_user
from backend.models import user, assessment
from backend.routers.auth_routes import router as auth_router
from backend.routers.user_routes import router as user_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="DysDiTect Clinical API")

origins = [
    "http://localhost:5173",   # React (Vite)
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.on_event("startup")
def startup_event():
    load_model()

@app.get("/health")
def health_check():
    return {"status": "DysDiTect backend running"}

@app.post("/assess")
def assess_child_api(request: AssessmentRequest):
    model = load_model()

    # 🔹 Get exact feature names used during model training
    feature_names = model.feature_names_in_

    # 🔹 Validate feature length
    if len(request.features) != len(feature_names):
        return {
            "error": f"Expected {len(feature_names)} features, but got {len(request.features)}"
        }

    # 🔹 Map incoming list to correct training feature names
    feature_dict = dict(zip(feature_names, request.features))

    # 🔹 Add required metadata fields for your pipeline
    feature_dict["subject_id"] = "api_input"
    feature_dict["label"] = 0  # dummy label (not used in prediction)

    # Convert to pandas Series (expected by assessment_engine)
    sample_series = pd.Series(feature_dict)

    # Run full assessment pipeline
    result = assess_child(model, sample_series)

    return {
        "probability": round(result["probability"], 3),
        "risk_level": result["risk_level"],
        "behaviour_findings": result["findings"]
    }

@app.post("/full-assessment")
async def full_assessment(
    handwriting_image: UploadFile = File(...),
    eye_data: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: user.User = Depends(get_current_user)
):
    model = load_model()

    # Create temp folder
    os.makedirs("temp", exist_ok=True)

    image_path = os.path.join("temp", handwriting_image.filename)
    eye_path = os.path.join("temp", eye_data.filename)

    # Save uploaded files
    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(handwriting_image.file, buffer)

    with open(eye_path, "wb") as buffer:
        shutil.copyfileobj(eye_data.file, buffer)

    # Run full pipeline
    result = run_full_pipeline(model, image_path, eye_path)

    # Save to database
    new_assessment = assessment.Assessment(
        user_id=current_user.id,
        probability=result["probability"],
        risk_level=result["risk_level"]
    )
    db.add(new_assessment)
    db.commit()

    return {
        "probability": round(result["probability"], 3),
        "risk_level": result["risk_level"],
        "behaviour_findings": result["findings"]
    }

@app.post("/generate-report")
def generate_report(payload: dict):

    print("Incoming payload:", payload)

    # ✅ Case 1: If scores exist
    if "scores" in payload:
        scores = payload["scores"]

    # ✅ Case 2: If only features exist (fallback)
    elif "features" in payload:
        features = payload["features"]

        # 🔥 TEMP LOGIC (replace with real model later)
        scores = {
            "handwriting": sum(features[:10]) / 10,
            "eye_tracking": sum(features[10:20]) / 10,
            "speech": sum(features[20:30]) / 10
        }

    else:
        return {"error": "Invalid input format"}

    # ---- Continue normally ----
    def get_severity(score):
        if score < 0.3:
            return "low"
        elif score < 0.6:
            return "moderate"
        else:
            return "high"

    structured_data = {
        "handwriting": {
            "score": scores["handwriting"],
            "severity": get_severity(scores["handwriting"])
        },
        "eye_tracking": {
            "score": scores["eye_tracking"],
            "severity": get_severity(scores["eye_tracking"])
        },
        "speech": {
            "score": scores["speech"],
            "severity": get_severity(scores["speech"])
        }
    }

    report = generate_ai_report(structured_data)

    return {
        "report": report,
        "structured_data": structured_data
    }

app.include_router(auth_router)
app.include_router(user_router)