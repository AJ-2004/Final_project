import pandas as pd
import os
import random

HAND_FILE = "features/handwriting/handwriting_child_scores.csv"
EYE_FILE = "features/eye_tracking/eye_scores.csv"
OUT_FILE = "features/fusion/fusion_dataset.csv"

# -----------------------------
# Load datasets
# -----------------------------
hand_df = pd.read_csv(HAND_FILE)
eye_df = pd.read_csv(EYE_FILE)

# split by label
hand_dys = hand_df[hand_df["label"] == 1]
hand_norm = hand_df[hand_df["label"] == 0]

eye_dys = eye_df[eye_df["label"] == 1]
eye_norm = eye_df[eye_df["label"] == 0]

print("Hand dys:", len(hand_dys), "Hand norm:", len(hand_norm))
print("Eye dys:", len(eye_dys), "Eye norm:", len(eye_norm))


# -----------------------------
# pairing helper
# -----------------------------
def make_pairs(df1, df2, label, max_pairs=1200):
    rows = []
    for _ in range(max_pairs):
        r1 = df1.sample(1).iloc[0]
        r2 = df2.sample(1).iloc[0]

        combined = pd.concat([
            r1.drop("label"),
            r2.drop(["label", "subject_id"])
        ])

        combined["label"] = label
        rows.append(combined)

    return pd.DataFrame(rows)


# balanced dataset
pairs_dd = make_pairs(hand_dys,  eye_dys,  1)  # true dyslexia
pairs_nn = make_pairs(hand_norm, eye_norm, 0)
pairs_dn = make_pairs(hand_dys,  eye_norm, 0)
pairs_nd = make_pairs(hand_norm, eye_dys,  0)

fusion_df = pd.concat([pairs_dd, pairs_nn, pairs_dn, pairs_nd], ignore_index=True)

# shuffle
fusion_df = fusion_df.sample(frac=1, random_state=42).reset_index(drop=True)

os.makedirs("features/fusion", exist_ok=True)
fusion_df.to_csv(OUT_FILE, index=False)

print("\nFusion dataset created:", fusion_df.shape)
print("Class distribution:\n", fusion_df["label"].value_counts())
