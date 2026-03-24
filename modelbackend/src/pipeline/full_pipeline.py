import pandas as pd
from src.handwriting.preprocess import preprocess_image
from src.handwriting.feature_extraction import extract_features_from_image
from src.handwriting.scoring import generate_scores_from_features

from src.eye_tracking.video_to_gaze import extract_gaze_from_video
# from src.eye_tracking.preprocess import preprocess_single_file
from src.eye_tracking.features import extract_features_from_df
from src.eye_tracking.scoring import score_features, load_scalers

from src.speech.video_to_audio import extract_audio
from src.speech.speech_observer import speech_observations

from src.assessment.assessment_engine import assess_child

import os


def run_full_pipeline(model, image_path, eye_csv_path):
    """
    End-to-end DysDiTect assessment
    """

    # ----------------------------
    # 1️⃣ Handwriting Pipeline
    # ----------------------------
    processed_img = preprocess_image(image_path)
    hand_features = extract_features_from_image(processed_img)
    hand_scores = generate_scores_from_features(hand_features)

    # ----------------------------
    # 2️⃣ Eye Tracking Pipeline
    # ----------------------------
    print("EYE PATH:", eye_csv_path)
    print("EXISTS:", os.path.exists(eye_csv_path))

    eye_df = extract_gaze_from_video(eye_csv_path)
    # eye_df = preprocess_single_file(eye_csv_path)
    eye_features = extract_features_from_df(eye_df)
    eye_scalers = load_scalers() 
    eye_scores = score_features(eye_features, eye_scalers)

    print("EYE DF:", type(eye_df))
    print("EYE FEATURES:", eye_features)
    print("EYE SCORES:", eye_scores)

    print("EYE DF HEAD:", eye_df.head())
    print("EYE FEATURES:", eye_features)

    # ----------------------------
# 3️⃣ Speech Pipeline (Report Only)
# ----------------------------
    audio_path = extract_audio(eye_csv_path)

    speech_obs, transcript, wpm = speech_observations(audio_path)

    print("TRANSCRIPT:", transcript)
    print("SPEECH OBS:", speech_obs)
    print("WPM:", wpm)

    # ----------------------------
    # 3️⃣ Combine Modalities
    # ----------------------------
    fusion_features = {**hand_scores, **eye_scores}

    # Add required metadata
    fusion_features["subject_id"] = "api_input"
    fusion_features["label"] = 0

    #sample_series = pd.Series(fusion_features)

    expected_features = model.feature_names_in_

    sample_series = pd.Series(fusion_features)

    sample_series = sample_series.reindex(expected_features, fill_value=0)

    # ----------------------------
    # 4️⃣ Run Assessment
    # ----------------------------
    result = assess_child(model, sample_series, speech_obs=speech_obs, wpm=wpm)

    return result

