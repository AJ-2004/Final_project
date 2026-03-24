import pandas as pd
from src.assessment.behaviour_interpreter import generate_behavioural_findings

df = pd.read_csv("features/fusion/fusion_dataset.csv")

sample = df.iloc[0].to_dict()

findings = generate_behavioural_findings(sample)

print("Observed Behaviour:")
for f in findings:
    print("-", f)
