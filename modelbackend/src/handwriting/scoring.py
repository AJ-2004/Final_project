import pandas as pd
#from pathlib import Path
import json
import os

FEATURE_DIRECTIONS = {
    "stroke_width_var": "high_is_dyslexic",
    "broken_strokes": "high_is_dyslexic",
    "baseline_dev": "high_is_dyslexic",
    "glcm_contrast": "high_is_dyslexic",
    "glcm_energy": "low_is_dyslexic",
    "glcm_homogeneity": "low_is_dyslexic"
}

def minmax_score(x, min_val, max_val):
    if max_val - min_val == 0:
        return 0.5
    return (x - min_val) / (max_val - min_val)

def generate_scores(csv_path, out_csv, scaler_path):
    df = pd.read_csv(csv_path)

    feature_cols = [c for c in df.columns if c != "label"]
    scores_df = pd.DataFrame()
    scalers = {}

    for feat in feature_cols:
        min_val = df[feat].min()
        max_val = df[feat].max()

        scalers[feat] = {
            "min": float(min_val),
            "max": float(max_val),
            "direction": FEATURE_DIRECTIONS.get(feat, "high_is_dyslexic")
        }

        raw_scores = df[feat].apply(
            lambda x: minmax_score(x, min_val, max_val)
        )

        # Invert score if needed
        if scalers[feat]["direction"] == "low_is_dyslexic":
            raw_scores = 1 - raw_scores

        scores_df[f"{feat}_score"] = raw_scores.clip(0, 1)

    scores_df["label"] = df["label"]

    os.makedirs(os.path.dirname(scaler_path), exist_ok=True)

    with open(scaler_path, "w") as f:
        json.dump(scalers, f, indent=4)

    scores_df.to_csv(out_csv, index=False)

def generate_scores_from_features(features):
    """
    Convert single feature dict → normalized scores (0–1)
    """

    scores = {}

    for key, value in features.items():
        try:
            # simple normalization (temporary)
            scores[key] = float(value)
        except:
            scores[key] = 0.0

    return scores

'''def extract_child_id(filename):
    name = Path(filename).stem
    return name.split("_")[0]'''
