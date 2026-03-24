import pandas as pd
from .risk_interpreter import predict_risk
from .behaviour_interpreter import generate_behavioural_findings


def assess_child(model, sample_row: pd.Series, speech_obs=None, wpm=None):
    """
    Full assessment pipeline
    """

    # prepare features for model
    features = sample_row.drop(labels=["subject_id", "label"], errors="ignore").to_frame().T

    # Step-1: risk prediction
    probability, risk = predict_risk(model, features)

    # Step-2: behaviour explanation
    findings = generate_behavioural_findings(sample_row.to_dict(), speech_obs=speech_obs, wpm=wpm)

    return {
        "probability": float(probability),
        "risk_level": risk,
        "findings": findings
    }
