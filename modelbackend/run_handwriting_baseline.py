from src.handwriting.train_baseline import (
    train_handcrafted_model,
    train_cnn_embedding_model
)
import os

FEATURE_DIR = "features/handwriting"
MODEL_DIR = "models/handwriting"

os.makedirs(MODEL_DIR, exist_ok=True)

train_handcrafted_model(
    csv_path=f"{FEATURE_DIR}/handwriting_features.csv",
    model_out=f"{MODEL_DIR}/handcrafted_model.pkl"
)

train_cnn_embedding_model(
    emb_path=f"{FEATURE_DIR}/cnn_embeddings.npy",
    label_path=f"{FEATURE_DIR}/cnn_labels.npy",
    model_out=f"{MODEL_DIR}/cnn_model.pkl"
)
