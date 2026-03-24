import joblib
import pandas as pd

from src.assessment.assessment_engine import assess_child

model = joblib.load("models/fusion/fusion_model.pkl")

df = pd.read_csv("features/fusion/fusion_dataset.csv")

result = assess_child(model, df.iloc[0])

print("Risk Level:", result["risk_level"])
print("Probability:", round(result["probability"], 3))

print("\nObserved Behaviour:")
for f in result["findings"]:
    print("-", f)
