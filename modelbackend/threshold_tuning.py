import pandas as pd
import numpy as np
import joblib
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split

# -----------------------------------
# 1️⃣ Load dataset
# -----------------------------------
df = pd.read_csv("features/fusion/fusion_dataset.csv")

# -----------------------------------
# 2️⃣ Subject-wise split
# -----------------------------------

# Get unique subjects
subjects = df["subject_id"].unique()

# Split subjects (80/20)
train_subj, test_subj = train_test_split(
    subjects,
    test_size=0.2,
    random_state=42,
    stratify=df.groupby("subject_id")["label"].first().values
)

train_df = df[df["subject_id"].isin(train_subj)]
test_df = df[df["subject_id"].isin(test_subj)]

# -----------------------------------
# 3️⃣ Separate features and label
# -----------------------------------
X_test = test_df.drop(columns=["subject_id", "label"])
y_test = test_df["label"]

# -----------------------------------
# 4️⃣ Load trained model
# -----------------------------------
model = joblib.load("models/fusion/fusion_model.pkl")

# Ensure correct feature order
X_test = X_test[model.feature_names_in_]

# -----------------------------------
# 5️⃣ Get probabilities
# -----------------------------------
probs = model.predict_proba(X_test)[:, 1]

# -----------------------------------
# 6️⃣ Evaluate thresholds
# -----------------------------------
thresholds = np.arange(0.30, 0.71, 0.05)

print("\n===== THRESHOLD TUNING RESULTS =====")

for t in thresholds:
    preds = (probs >= t).astype(int)

    print(f"\nThreshold: {t:.2f}")
    print(classification_report(y_test, preds))