import os
import json
import pandas as pd
from src.eye_tracking.scoring import (
    compute_feature_scalers,
    score_features,
    FEATURE_DIRECTIONS
)

FEATURE_FILE = "features/eye_tracking/eye_features.csv"
OUTPUT_SCORE_FILE = "features/eye_tracking/eye_scores.csv"
SCALER_FILE = "analysis/eye_tracking/feature_scalers.json"

os.makedirs("analysis/eye_tracking", exist_ok=True)

# Load features
df = pd.read_csv(FEATURE_FILE)

feature_cols = list(FEATURE_DIRECTIONS.keys())

# Compute scalers
scalers = compute_feature_scalers(df, feature_cols)

# Save scalers
with open(SCALER_FILE, "w") as f:
    json.dump(scalers, f, indent=4)
    

# Score features
score_df = score_features(df, scalers)
score_df.to_csv(OUTPUT_SCORE_FILE, index=False)

print("✅ Eye-tracking feature scoring completed.")
