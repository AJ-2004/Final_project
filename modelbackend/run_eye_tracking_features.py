import os
import pandas as pd
from src.eye_tracking.features import extract_features

FIX_DIR = "data/processed/eye_tracking/events/fixations"
SAC_DIR = "data/processed/eye_tracking/events/saccades"
OUT_FILE = "features/eye_tracking/eye_features.csv"

os.makedirs("features/eye_tracking", exist_ok=True)

rows = []

for group in ["Dyslexic", "Control"]:
    fix_group = os.path.join(FIX_DIR, group)
    sac_group = os.path.join(SAC_DIR, group)

    for file in os.listdir(fix_group):
        if file.endswith("_fixations.csv"):
            subject_id = file.replace("_fixations.csv", "")
            fix_path = os.path.join(fix_group, file)
            sac_path = os.path.join(sac_group, f"{subject_id}_saccades.csv")

            fix_df = pd.read_csv(fix_path)
            sac_df = pd.read_csv(sac_path)

            features = extract_features(fix_df, sac_df)
            features['subject_id'] = subject_id
            features['label'] = 1 if group == "Dyslexic" else 0

            rows.append(features)

df = pd.DataFrame(rows)
df.to_csv(OUT_FILE, index=False)

print("✅ Eye-tracking feature extraction completed.")
