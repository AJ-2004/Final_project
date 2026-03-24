import pandas as pd
import random
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix

HAND_FILE = "features/handwriting/handwriting_child_scores.csv"
EYE_FILE = "features/eye_tracking/eye_scores.csv"

# -----------------------------
# Load child-level data
# -----------------------------
hand_df = pd.read_csv(HAND_FILE)
eye_df = pd.read_csv(EYE_FILE)

# split children (not pairs)
hand_train = hand_df.sample(frac=0.8, random_state=42)
hand_test = hand_df.drop(hand_train.index)

eye_train = eye_df.sample(frac=0.8, random_state=42)
eye_test = eye_df.drop(eye_train.index)

print("Hand train/test:", len(hand_train), len(hand_test))
print("Eye train/test:", len(eye_train), len(eye_test))


# -----------------------------
# pairing function
# -----------------------------
def make_pairs(hand, eye, n_pairs=1200):
    rows = []
    for _ in range(n_pairs):
        h = hand.sample(1).iloc[0]
        e = eye.sample(1).iloc[0]

        label = 1 if (h["label"] == 1 and e["label"] == 1) else 0

        combined = pd.concat([
            h.drop("label"),
            e.drop(["label", "subject_id"])
        ])
        combined["label"] = label
        rows.append(combined)

    return pd.DataFrame(rows)


# build datasets separately
train_df = make_pairs(hand_train, eye_train, 4000)
test_df  = make_pairs(hand_test,  eye_test,  1000)

print("Train pairs:", train_df.shape)
print("Test pairs:", test_df.shape)

# -----------------------------
# Train model
# -----------------------------
X_train = train_df.drop(columns=["label","subject_id"])
y_train = train_df["label"]

X_test = test_df.drop(columns=["label","subject_id"])
y_test = test_df["label"]

model = RandomForestClassifier(
    n_estimators=300,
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
