import os
import json
import pandas as pd
import numpy as np

# ---------------------------
# Feature Direction Map
# ---------------------------
# +1 → higher value = more dyslexia
# -1 → higher value = less dyslexia
FEATURE_DIRECTIONS = {
    'mean_fixation_duration': +1,
    'std_fixation_duration': +1,
    'fixation_count': +1,
    'total_fixation_time': +1,
    'mean_saccade_length': -1,
    'mean_saccade_duration': +1,
    'backward_saccade_count': +1,
    'backward_saccade_ratio': +1,
    'total_reading_time': +1,
    'fixation_to_saccade_ratio': +1
}

def load_scalers(path="analysis/eye_tracking/feature_scalers.json"):
    with open(path, "r") as f:
        return json.load(f)

# ---------------------------
# Scoring Functions
# ---------------------------

def compute_feature_scalers(df, feature_cols):
    scalers = {}
    for col in feature_cols:
        scalers[col] = {
            'min': float(df[col].min()),
            'max': float(df[col].max())
        }
    return scalers


def normalize_feature(value, min_val, max_val):
    if max_val == min_val:
        return 0.0
    return (value - min_val) / (max_val - min_val)


def score_features(features, scalers):
    scores = {}

    for key, value in features.items():
        if key not in scalers:
            continue

        min_val = scalers[key]["min"]
        max_val = scalers[key]["max"]

        # normalize to 0–1
        score = (value - min_val) / (max_val - min_val + 1e-8)
        score = max(0, min(1, score))  # clamp

        scores[key + "_score"] = score

    return scores
