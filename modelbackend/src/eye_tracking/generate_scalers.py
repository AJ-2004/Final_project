import pandas as pd
import json
import glob

from src.eye_tracking.preprocess import preprocess_single_file
from src.eye_tracking.features import extract_features_from_df
from src.eye_tracking.scoring import compute_feature_scalers

feature_list = []


DATA_PATH = "data/processed/eye_tracking/cleaned/**/*.csv"
files = glob.glob(DATA_PATH, recursive=True)
print("FILES FOUND:", len(files))

for file in files:
    try:
        print("Processing:", file)
        df = preprocess_single_file(file)

        if df is None or df.empty:
            print("❌ Empty DF:", file)
            continue

        print("DF SHAPE:", df.shape)

        features = extract_features_from_df(df)
        print("FEATURES:", features)


        feature_list.append(features)
    except Exception as e:
        print(f"❌ ERROR in {file}: {e}")
        continue

print("TOTAL FEATURES:", len(feature_list))

df_features = pd.DataFrame(feature_list)

scalers = compute_feature_scalers(df_features, df_features.columns)

# Save scalers
with open("analysis/eye_tracking/feature_scalers.json", "w") as f:
    json.dump(scalers, f, indent=4)

print("✅ Scalers generated successfully!")