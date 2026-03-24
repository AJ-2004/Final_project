import pandas as pd
import os
from pathlib import Path

FEATURE_FILE = "features/handwriting/handwriting_scores.csv"
OUTPUT_FILE = "features/handwriting/handwriting_child_scores.csv"
DATASET_DIR = "data/raw/handwriting"

# -----------------------------
# 1. Load feature scores
# -----------------------------
df = pd.read_csv(FEATURE_FILE)
print("Feature rows:", len(df))

# -----------------------------
# 2. Recreate extraction order
# -----------------------------
filenames = []
labels = []

for label, cls in enumerate(["non_dyslexic", "dyslexic"]):
    cls_path = os.path.join(DATASET_DIR, cls)

    for img_name in os.listdir(cls_path):  # SAME AS feature_extraction.py
        filenames.append(img_name)
        labels.append(label)

print("Images found:", len(filenames))

if len(filenames) != len(df):
    raise Exception(
        f"Mismatch! Features={len(df)} but raw images={len(filenames)}"
    )

df["filename"] = filenames
df["label"] = labels

# -----------------------------
# 3. Extract subject_id
# -----------------------------
def extract_child_id(row):
    name = row["filename"]
    label = row["label"]

    base_id = name.split("_")[0].split(".")[0]

    if label == 1:
        return f"D_{base_id}"
    else:
        return f"N_{base_id}"


df["subject_id"] = df.apply(extract_child_id, axis=1)


# -----------------------------
# 4. Aggregate per child
# -----------------------------
feature_cols = [c for c in df.columns if c not in ["filename", "subject_id", "label"]]

child_df = df.groupby("subject_id")[feature_cols].mean().reset_index()

# if any sample dyslexic -> child dyslexic
child_labels = df.groupby("subject_id")["label"].max().reset_index()

child_df = child_df.merge(child_labels, on="subject_id")

# -----------------------------
# 5. Save
# -----------------------------
child_df.to_csv(OUTPUT_FILE, index=False)

print("\nSaved:", OUTPUT_FILE)
print("Total children:", len(child_df))
