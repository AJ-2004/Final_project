import os
import numpy as np
from src.handwriting.dataset import HandwritingDataset
from src.handwriting.cnn_embeddings import extract_cnn_embeddings

DATA_DIR = "data/processed/handwriting/augmented"
OUT_DIR = "features/handwriting"

os.makedirs(OUT_DIR, exist_ok=True)

dataset = HandwritingDataset(DATA_DIR)
embeddings, labels = extract_cnn_embeddings(dataset)

np.save(os.path.join(OUT_DIR, "cnn_embeddings.npy"), embeddings)
np.save(os.path.join(OUT_DIR, "cnn_labels.npy"), labels)

print("✅ CNN handwriting embeddings extracted.")
print("Embedding shape:", embeddings.shape)
