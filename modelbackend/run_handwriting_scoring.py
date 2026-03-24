from src.handwriting.scoring import generate_scores
import os

FEATURE_DIR = "features/handwriting"
ANALYSIS_DIR = "analysis/handwriting"

os.makedirs(ANALYSIS_DIR, exist_ok=True)

generate_scores(
    csv_path=f"{FEATURE_DIR}/handwriting_features.csv",
    out_csv=f"{FEATURE_DIR}/handwriting_scores.csv",
    scaler_path=f"{ANALYSIS_DIR}/feature_scalers.json"
)

print("✅ Handwriting features converted to dyslexia scores.")
