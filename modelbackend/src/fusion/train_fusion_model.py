import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix

DATA_FILE = "features/fusion/fusion_dataset.csv"
MODEL_OUT = "models/fusion/fusion_model_new.pkl"

# -----------------------------
# Load
# -----------------------------
df = pd.read_csv(DATA_FILE)

# remove identity column
if "subject_id" in df.columns:
    df = df.drop(columns=["subject_id"])

X = df.drop(columns=["label"])
y = df["label"]


print("Dataset:", X.shape)

# -----------------------------
# Split
# -----------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print("Train:", len(X_train), "Test:", len(X_test))

# -----------------------------
# Train
# -----------------------------
model = RandomForestClassifier(
    n_estimators=300,
    max_depth=None,
    class_weight="balanced",
    random_state=42
)

model.fit(X_train, y_train)

# -----------------------------
# Evaluate
# -----------------------------
pred = model.predict(X_test)

print("\nClassification Report:")
print(classification_report(y_test, pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, pred))

# -----------------------------
# Save
# -----------------------------
os.makedirs("models/fusion", exist_ok=True)
joblib.dump(model, MODEL_OUT)

print("\nModel saved to:", MODEL_OUT)
