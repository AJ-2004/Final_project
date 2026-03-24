import os
import numpy as np
import pandas as pd
from scipy.signal import savgol_filter

from src.eye_tracking.gaze_extraction import extract_gaze_from_video
import pandas as pd

# ---------------------------
# Configuration
# ---------------------------
RAW_DATA_DIR = "data/raw/eye_tracking"
OUTPUT_DIR = "data/processed/eye_tracking/cleaned"

WINDOW_LENGTH = 7   # for smoothing (must be odd)
POLY_ORDER = 2

os.makedirs(OUTPUT_DIR, exist_ok=True)

# ---------------------------
# Utility Functions
# ---------------------------

def load_eye_tracking_csv(path):
    df = pd.read_csv(path)
    return df[['T', 'LX', 'LY', 'RX', 'RY']]

def combine_eyes(df):
    df['X'] = df[['LX', 'RX']].mean(axis=1)
    df['Y'] = df[['LY', 'RY']].mean(axis=1)
    return df[['T', 'X', 'Y']]

def clean_invalid_points(df):
    df.replace(0, np.nan, inplace=True)
    df.interpolate(method='linear', inplace=True)
    df.dropna(inplace=True)
    return df

def smooth_gaze(df):
    if len(df) >= WINDOW_LENGTH:
        df['X'] = savgol_filter(df['X'], WINDOW_LENGTH, POLY_ORDER)
        df['Y'] = savgol_filter(df['Y'], WINDOW_LENGTH, POLY_ORDER)
    return df

def compute_velocity(df):
    dx = np.diff(df['X'], prepend=df['X'].iloc[0])
    dy = np.diff(df['Y'], prepend=df['Y'].iloc[0])
    dt = np.diff(df['T'], prepend=df['T'].iloc[0])
    dt[dt == 0] = 1  # avoid division by zero

    velocity = np.sqrt(dx**2 + dy**2) / dt
    df['velocity'] = velocity
    return df

# ---------------------------
# Main Processing Pipeline
# ---------------------------

def preprocess_file(input_path, output_path):
    df = load_eye_tracking_csv(input_path)
    df = combine_eyes(df)
    df = clean_invalid_points(df)
    df = smooth_gaze(df)
    df = compute_velocity(df)
    df.to_csv(output_path, index=False)

def preprocess_dataset(group_name):
    input_dir = os.path.join(RAW_DATA_DIR, group_name)
    output_dir = os.path.join(OUTPUT_DIR, group_name)
    os.makedirs(output_dir, exist_ok=True)

    for file in os.listdir(input_dir):
        if file.endswith(".csv"):
            in_path = os.path.join(input_dir, file)
            out_path = os.path.join(output_dir, file.replace(".csv", "_cleaned.csv"))
            preprocess_file(in_path, out_path)

def preprocess_single_file(file_path):
    df = pd.read_csv(file_path)

    # ----------------------------
    # 🔥 COLUMN STANDARDIZATION
    # ----------------------------

    # Example mappings (adjust after seeing your columns)
    if "gaze_x" in df.columns and "gaze_y" in df.columns:
        df = df.rename(columns={"gaze_x": "x", "gaze_y": "y"})

    elif "LeftEyeX" in df.columns and "LeftEyeY" in df.columns:
        df = df.rename(columns={"LeftEyeX": "x", "LeftEyeY": "y"})

    elif "X" in df.columns and "Y" in df.columns:
        df = df.rename(columns={"X": "x", "Y": "y"})

    # ----------------------------
    # Keep only needed columns
    # ----------------------------
    df = df[["x", "y"]].dropna()

    return df

# ---------------------------
# Run
# ---------------------------

if __name__ == "__main__":
    preprocess_dataset("Dyslexic")
    preprocess_dataset("Control")
    print("✅ Eye-tracking preprocessing completed.")
