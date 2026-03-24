import pandas as pd
import numpy as np
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix

# -----------------------------------
# 1️⃣ Load fusion dataset
# -----------------------------------
df = pd.read_csv("features/fusion/fusion_dataset.csv")

# -----------------------------------
# 2️⃣ Subject-wise split
# -----------------------------------
subjects = df["subject_id"].unique()

# Get subject-level labels
subject_labels = df.groupby("subject_id")["label"].first().values

train_subj, test_subj = train_test_split(
    subjects,
    test_size=0.2,
    random_state=42,
    stratify=subject_labels
)

train_df = df[df["subject_id"].isin(train_subj)]
test_df = df[df["subject_id"].isin(test_subj)]

# -----------------------------------
# 3️⃣ Separate features and labels
# -----------------------------------
X_train = train_df.drop(columns=["subject_id", "label"])
y_train = train_df["label"]

X_test = test_df.drop(columns=["subject_id", "label"])
y_test = test_df["label"]

# -----------------------------------
# 4️⃣ Train Random Forest
# -----------------------------------
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

model.fit(X_train, y_train)

# -----------------------------------
# 5️⃣ Evaluate (default threshold 0.5)
# -----------------------------------
preds = model.predict(X_test)

print("\n===== BASE MODEL PERFORMANCE =====")
print(classification_report(y_test, preds))
print("\nConfusion Matrix:")
print(confusion_matrix(y_test, preds))

# -----------------------------------
# 6️⃣ Save model and evaluation data
# -----------------------------------
joblib.dump(model, "models/fusion/multimodal_rf_v2.pkl")

X_test.to_csv("models/X_test.csv", index=False)
y_test.to_csv("models/y_test.csv", index=False)

probs = model.predict_proba(X_test)[:, 1]
pd.DataFrame({"probability": probs}).to_csv("models/test_probabilities.csv", index=False)

probs = model.predict_proba(X_test)[:, 1]
print("Min prob:", probs.min())
print("Max prob:", probs.max())
print("Unique probs:", len(set(probs)))

print("\nModel and evaluation files saved.")