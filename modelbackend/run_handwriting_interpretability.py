from src.handwriting.interpretability import (
    analyze_handcrafted_importance,
    analyze_cnn_importance
)
import os

FEATURE_DIR = "features/handwriting"
MODEL_DIR = "models/handwriting"
OUT_DIR = "analysis/handwriting"

os.makedirs(OUT_DIR, exist_ok=True)

analyze_handcrafted_importance(
    csv_path=f"{FEATURE_DIR}/handwriting_features.csv",
    model_path=f"{MODEL_DIR}/handcrafted_model.pkl",
    out_csv=f"{OUT_DIR}/handcrafted_importance.csv"
)

analyze_cnn_importance(
    emb_path=f"{FEATURE_DIR}/cnn_embeddings.npy",
    model_path=f"{MODEL_DIR}/cnn_model.pkl",
    out_csv=f"{OUT_DIR}/cnn_importance.csv"
)
