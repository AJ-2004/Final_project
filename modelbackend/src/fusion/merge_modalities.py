import pandas as pd

HAND_FILE = "features/handwriting/handwriting_child_scores.csv"
EYE_FILE = "features/eye_tracking/eye_scores.csv"
OUT_FILE = "features/fusion/fusion_dataset.csv"

# -----------------------------
# 1. Load datasets
# -----------------------------
hand_df = pd.read_csv(HAND_FILE)
eye_df = pd.read_csv(EYE_FILE)

print("Handwriting children:", len(hand_df))
print("Eye-tracking children:", len(eye_df))

# -----------------------------
# 2. Rename eye column if needed
# -----------------------------
if "subject_id" not in eye_df.columns:
    eye_df = eye_df.rename(columns={"subject_id": "subject_id"})

# -----------------------------
# 3. Merge on child id
# -----------------------------
fusion_df = pd.merge(hand_df, eye_df, on="subject_id", suffixes=("_hand", "_eye"))

print("Common children after merge:", len(fusion_df))

# -----------------------------
# 4. Resolve label column
# -----------------------------
# keep one label only
if "label_hand" in fusion_df.columns and "label_eye" in fusion_df.columns:
    fusion_df["label"] = fusion_df[["label_hand", "label_eye"]].max(axis=1)
    fusion_df = fusion_df.drop(columns=["label_hand", "label_eye"])

# -----------------------------
# 5. Save fusion dataset
# -----------------------------
fusion_df.to_csv(OUT_FILE, index=False)

print("\nSaved:", OUT_FILE)
print("Final dataset shape:", fusion_df.shape)
