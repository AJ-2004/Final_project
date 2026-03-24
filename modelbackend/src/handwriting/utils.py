import numpy as np
import cv2
from skimage.feature import graycomatrix, graycoprops

def stroke_width_variance(binary_img):
    dist = cv2.distanceTransform(binary_img.astype(np.uint8), cv2.DIST_L2, 5)
    return np.var(dist[dist > 0])

def broken_stroke_count(binary_img):
    num_labels, _ = cv2.connectedComponents(binary_img.astype(np.uint8))
    return num_labels

def baseline_deviation(binary_img):
    rows = np.where(binary_img.sum(axis=1) > 0)[0]
    return np.std(rows) if len(rows) > 0 else 0

def glcm_features(binary_img):
    glcm = graycomatrix(
        (binary_img * 255).astype(np.uint8),
        distances=[1],
        angles=[0],
        symmetric=True,
        normed=True
    )

    return {
        "glcm_contrast": graycoprops(glcm, 'contrast')[0, 0],
        "glcm_energy": graycoprops(glcm, 'energy')[0, 0],
        "glcm_homogeneity": graycoprops(glcm, 'homogeneity')[0, 0],
    }
