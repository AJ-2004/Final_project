import cv2
import os
import numpy as np

IMG_SIZE = 256

def preprocess_image(img_path):
    img = cv2.imread(img_path, cv2.IMREAD_GRAYSCALE)

    # Resize with aspect ratio
    img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))

    # Noise removal
    img = cv2.medianBlur(img, 5)

    # Adaptive thresholding
    bin_img = cv2.adaptiveThreshold(
        img, 255,
        cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
        cv2.THRESH_BINARY_INV,
        11, 2
    )

    # Normalize
    norm_img = bin_img / 255.0

    return norm_img
