import os
import pandas as pd
import numpy as np

# ---------------------------
# Feature Extraction
# ---------------------------

def extract_features(fixations_df, saccades_df):
    features = {}

    # ---- Fixation-based features ----
    if not fixations_df.empty:
        features['mean_fixation_duration'] = fixations_df['duration'].mean()
        features['std_fixation_duration'] = fixations_df['duration'].std()
        features['fixation_count'] = len(fixations_df)
        features['total_fixation_time'] = fixations_df['duration'].sum()
    else:
        features.update({
            'mean_fixation_duration': 0,
            'std_fixation_duration': 0,
            'fixation_count': 0,
            'total_fixation_time': 0
        })

    # ---- Saccade-based features ----
    if not saccades_df.empty:
        features['mean_saccade_length'] = saccades_df['length'].mean()
        features['mean_saccade_duration'] = saccades_df['duration'].mean()

        backward = saccades_df[saccades_df['direction'] == 'backward']
        features['backward_saccade_count'] = len(backward)
        features['backward_saccade_ratio'] = (
            len(backward) / len(saccades_df)
        )
    else:
        features.update({
            'mean_saccade_length': 0,
            'mean_saccade_duration': 0,
            'backward_saccade_count': 0,
            'backward_saccade_ratio': 0
        })

    # ---- Combined features ----
    total_reading_time = (
        features['total_fixation_time'] +
        saccades_df['duration'].sum() if not saccades_df.empty else 0
    )

    features['total_reading_time'] = total_reading_time

    if len(saccades_df) > 0:
        features['fixation_to_saccade_ratio'] = (
            features['fixation_count'] / len(saccades_df)
        )
    else:
        features['fixation_to_saccade_ratio'] = 0

    return features

""" def extract_features_from_df(df):
    if df is None or len(df) == 0:
        return {"eye_mean_x": 0, "eye_mean_y": 0, "eye_std": 0}

    features = {}

    features["eye_mean_x"] = float(df["x"].mean())
    features["eye_mean_y"] = float(df["y"].mean())

    # movement variation
    dx = df["x"].diff().fillna(0)
    dy = df["y"].diff().fillna(0)

    features["eye_movement"] = float((dx**2 + dy**2).mean())

    return features """


def extract_features_from_df(df):
    """
    Convert raw gaze points → reading behavior features
    """

    df["x"] = df["x"].rolling(window=5, min_periods=1).mean()
    df["y"] = df["y"].rolling(window=5, min_periods=1).mean()

    x = df["x"].values
    y = df["y"].values

    # ----------------------------
    # Fixation features
    # ----------------------------
    dx = np.diff(x)
    dy = np.diff(y)
    dist = np.sqrt(dx**2 + dy**2)

    # Threshold to separate fixation vs saccade
    FIXATION_THRESHOLD = np.percentile(dist, 30)

    fixations = dist < FIXATION_THRESHOLD
    saccades = dist >= FIXATION_THRESHOLD

    # ----------------------------
    # Fixation stats
    # ----------------------------
    fixation_durations = []
    current_duration = 0

    for f in fixations:
        if f:
            current_duration += 1
        else:
            if current_duration > 0:
                fixation_durations.append(current_duration)
                current_duration = 0

    if current_duration > 0:
        fixation_durations.append(current_duration)

    fixation_durations = np.array(fixation_durations)

    # ----------------------------
    # Features
    # ----------------------------
    features = {
        "mean_fixation_duration": float(np.mean(fixation_durations)) if len(fixation_durations) else 0,
        "std_fixation_duration": float(np.std(fixation_durations)) if len(fixation_durations) else 0,
        "fixation_count": int(len(fixation_durations)),
        "total_fixation_time": float(np.sum(fixation_durations)),

        "mean_saccade_length": float(np.mean(dist[saccades])) if np.any(saccades) else 0,
        "mean_saccade_duration": float(np.mean(saccades.astype(int))) if len(saccades) else 0,

        "backward_saccade_count": int(np.sum(dx < 0)),
        "backward_saccade_ratio": float(np.mean(dx < 0)),

        "total_reading_time": len(df),

        "fixation_to_saccade_ratio": float(
            np.sum(fixations) / (np.sum(saccades) + 1e-8)
        )
    }

    return features