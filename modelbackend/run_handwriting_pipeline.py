from src.handwriting.feature_extraction import extract_features
import os

DATA_DIR = "data/raw/handwriting"
OUT_DIR = "features/handwriting"

os.makedirs(OUT_DIR, exist_ok=True)

df = extract_features(DATA_DIR)
df.to_csv(os.path.join(OUT_DIR, "handwriting_features.csv"), index=False)

print("✅ Handwriting feature extraction completed.")
