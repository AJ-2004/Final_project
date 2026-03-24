import os
import pandas as pd
from src.handwriting.preprocess import preprocess_image
from src.handwriting.utils import (
    stroke_width_variance,
    broken_stroke_count,
    baseline_deviation,
    glcm_features
)

def extract_features(data_dir):
    records = []

    for label, cls in enumerate(["non_dyslexic", "dyslexic"]):
        cls_path = os.path.join(data_dir, cls)

        for img_name in os.listdir(cls_path):
            img_path = os.path.join(cls_path, img_name)
            img = preprocess_image(img_path)

            features = {
                "stroke_width_var": stroke_width_variance(img),
                "broken_strokes": broken_stroke_count(img),
                "baseline_dev": baseline_deviation(img),
            }

            features.update(glcm_features(img))
            features["label"] = label

            records.append(features)

    return pd.DataFrame(records)

def extract_features_from_image(image):
    # image = numpy array

    features = {}

    # Example features (adapt based on your code)
    features["mean_intensity"] = image.mean()
    features["std_intensity"] = image.std()

    return features