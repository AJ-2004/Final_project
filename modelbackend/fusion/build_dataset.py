import pandas as pd
from pathlib import Path

# Paths
HAND_PATH = Path("features/handwriting/handwriting_scores.csv")
EYE_PATH = Path("features/eye_tracking/eye_scores.csv")
OUT_PATH = Path("features/fusion/fusion_dataset.csv")

OUT_PATH.parent.mkdir(parents=True, exist_ok=True)


def validate_columns(df, name):
    if "child_id" not in df.columns:
        raise ValueError(f"{name} missing 'child_id' column")

    if "label" not in df.columns:
        raise ValueError(f"{name} missing 'label' column")


def prefix_columns(df, prefix):
    """Add modality prefix to avoid name collision"""
    cols = {}
    for c in df.columns:
        if c not in ["child_id", "label"]:
            cols[c] = f"{prefix}_{c}"
    return df.rename(columns=cols)


def main():

    print("Loading score files...")
    hand = pd.read_csv(HAND_PATH)
    eye = pd.read_csv(EYE_PATH)

    validate_columns(hand, "Handwriting scores")
    validate_columns(eye, "Eye tracking scores")

    print("Prefixing feature columns...")
    hand = prefix_columns(hand, "h")
    eye = prefix_columns(eye, "e")

    print("Merging modalities on child_id...")
    fusion = pd.merge(hand, eye, on="child_id", how="inner")

    # resolve label duplication
    if "label_x" in fusion.columns and "label_y" in fusion.columns:
        mismatch = fusion[fusion["label_x"] != fusion["label_y"]]
        if len(mismatch) > 0:
            print("WARNING: label mismatch found between modalities!")
            print(mismatch[["child_id", "label_x", "label_y"]])

        fusion["label"] = fusion["label_x"]
        fusion.drop(columns=["label_x", "label_y"], inplace=True)

    print(f"Total fused samples: {len(fusion)}")

    fusion.to_csv(OUT_PATH, index=False)
    print(f"Fusion dataset saved to {OUT_PATH}")


if __name__ == "__main__":
    main()
