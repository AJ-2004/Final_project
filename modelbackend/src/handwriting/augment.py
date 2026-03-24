import cv2
import os
import albumentations as A

# Augmentation pipeline
augmenter = A.Compose([
    A.Rotate(limit=5, p=0.5),
    A.ShiftScaleRotate(
        shift_limit=0.05,
        scale_limit=0.05,
        rotate_limit=0,
        p=0.5
    ),
    A.ElasticTransform(
        alpha=20,
        sigma=5,
        alpha_affine=5,
        p=0.4
    )
])

def augment_and_save(img_path, save_dir, n_aug=3):
    img = cv2.imread(img_path, cv2.IMREAD_GRAYSCALE)

    if img is None:
        return

    os.makedirs(save_dir, exist_ok=True)
    base = os.path.splitext(os.path.basename(img_path))[0]

    for i in range(n_aug):
        augmented = augmenter(image=img)["image"]
        out_path = os.path.join(save_dir, f"{base}_aug{i}.png")
        cv2.imwrite(out_path, augmented)
