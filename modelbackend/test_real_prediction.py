import joblib
import pandas as pd

from src.assessment.risk_interpreter import predict_risk

# load trained multimodal model
model = joblib.load("models/fusion/fusion_model.pkl")

# load one sample from your dataset
df = pd.read_csv("features/fusion/fusion_dataset.csv")

# take first child/sample
sample = df.drop(columns=["label", "subject_id"]).iloc[[0]]

prob, risk = predict_risk(model, sample)

print("Probability:", round(prob, 3))
print("Risk Level:", risk)
