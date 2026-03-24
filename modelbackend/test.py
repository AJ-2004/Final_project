import pandas as pd

df = pd.read_csv("features/fusion/fusion_dataset.csv")

print(df.groupby("subject_id").mean())