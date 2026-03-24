import pandas as pd
import numpy as np

# ---------------------------
# Parameters
# ---------------------------
FIXATION_VELOCITY_THRESHOLD = 0.03  # gaze speed threshold
MIN_FIXATION_DURATION = 100         # milliseconds

# ---------------------------
# Fixation Detection
# ---------------------------

def detect_fixations(df):
    """
    Detect fixations using velocity thresholding.
    Input: DataFrame with columns [T, X, Y, velocity]
    Output: DataFrame of fixations
    """

    fixations = []
    start_idx = None

    for i in range(len(df)):
        if df.loc[i, 'velocity'] < FIXATION_VELOCITY_THRESHOLD:
            if start_idx is None:
                start_idx = i
        else:
            if start_idx is not None:
                end_idx = i - 1
                duration = df.loc[end_idx, 'T'] - df.loc[start_idx, 'T']

                if duration >= MIN_FIXATION_DURATION:
                    fixation = {
                        'start_time': df.loc[start_idx, 'T'],
                        'end_time': df.loc[end_idx, 'T'],
                        'duration': duration,
                        'x_mean': df.loc[start_idx:end_idx, 'X'].mean(),
                        'y_mean': df.loc[start_idx:end_idx, 'Y'].mean()
                    }
                    fixations.append(fixation)

                start_idx = None

    return pd.DataFrame(fixations)

# ---------------------------
# Saccade Detection
# ---------------------------

def detect_saccades(df):
    """
    Detect saccades from velocity spikes.
    Input: DataFrame with columns [T, X, Y, velocity]
    Output: DataFrame of saccades
    """

    saccades = []
    start_idx = None

    for i in range(len(df)):
        if df.loc[i, 'velocity'] >= FIXATION_VELOCITY_THRESHOLD:
            if start_idx is None:
                start_idx = i
        else:
            if start_idx is not None:
                end_idx = i - 1

                dx = df.loc[end_idx, 'X'] - df.loc[start_idx, 'X']
                dy = df.loc[end_idx, 'Y'] - df.loc[start_idx, 'Y']

                saccade = {
                    'start_time': df.loc[start_idx, 'T'],
                    'end_time': df.loc[end_idx, 'T'],
                    'duration': df.loc[end_idx, 'T'] - df.loc[start_idx, 'T'],
                    'length': np.sqrt(dx**2 + dy**2),
                    'direction': 'forward' if dx > 0 else 'backward'
                }
                saccades.append(saccade)

                start_idx = None

    return pd.DataFrame(saccades)

# ---------------------------
# Full Pipeline
# ---------------------------

def process_eye_events(input_csv, fixation_out, saccade_out):
    df = pd.read_csv(input_csv)

    fixations = detect_fixations(df)
    saccades = detect_saccades(df)

    fixations.to_csv(fixation_out, index=False)
    saccades.to_csv(saccade_out, index=False)
