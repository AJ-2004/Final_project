import os
from src.handwriting.augment import augment_and_save

RAW_DIR = "data/raw/handwriting"
OUT_DIR = "data/processed/handwriting/augmented"

CLASS_MAP = ["dyslexic", "non_dyslexic"]

AUG_PER_IMAGE = 3

for cls in CLASS_MAP:
    input_dir = os.path.join(RAW_DIR, cls)
    output_dir = os.path.join(OUT_DIR, cls)

    for img_name in os.listdir(input_dir):
        if not img_name.lower().endswith((".png", ".jpg", ".jpeg")):
            continue

        img_path = os.path.join(input_dir, img_name)
        augment_and_save(img_path, output_dir, n_aug=AUG_PER_IMAGE)

print("✅ Handwriting data augmentation completed.")
