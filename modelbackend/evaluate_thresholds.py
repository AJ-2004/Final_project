# evaluate_thresholds.py

import joblib
import pandas as pd
import numpy as np
from sklearn.metrics import classification_report

# -------------------------
# 1️⃣ Load model
# -------------------------
model = joblib.load("models/fusion/fusion_model.pkl")

# -------------------------
# 2️⃣ Load test dataset
# -------------------------
# Use the SAME test set you used during evaluation

test_df = pd.read_csv("data/test_pairs.csv")  # <-- adjust path

# Separate features & label
X_test = test_df.drop(columns=["label", "subject_id"])
y_test = test_df["label"]

# Ensure correct feature order
X_test = X_test[model.feature_names_in_]

# -------------------------
# 3️⃣ Get probabilities
# -------------------------
probs = model.predict_proba(X_test)[:, 1]

# -------------------------
# 4️⃣ Evaluate thresholds
# -------------------------
thresholds = np.arange(0.30, 0.71, 0.05)

for t in thresholds:
    preds = (probs >= t).astype(int)
    print(f"\nThreshold: {t}")
    print(classification_report(y_test, preds))