import pandas as pd
import numpy as np
import joblib

# -----------------------------------
# Handcrafted Feature Importance
# -----------------------------------
def analyze_handcrafted_importance(csv_path, model_path, out_csv):
    df = pd.read_csv(csv_path)
    X = df.drop(columns=["label"])

    clf, _ = joblib.load(model_path)

    importances = clf.feature_importances_

    importance_df = pd.DataFrame({
        "feature": X.columns,
        "importance": importances
    }).sort_values(by="importance", ascending=False)

    importance_df.to_csv(out_csv, index=False)
    print("\n📝 Handcrafted Feature Importance")
    print(importance_df)


# -----------------------------------
# CNN Embedding Importance
# -----------------------------------
def analyze_cnn_importance(emb_path, model_path, out_csv):
    X = np.load(emb_path)
    clf, _ = joblib.load(model_path)

    importances = clf.feature_importances_

    importance_df = pd.DataFrame({
        "embedding_dim": [f"dim_{i}" for i in range(X.shape[1])],
        "importance": importances
    }).sort_values(by="importance", ascending=False)

    importance_df.to_csv(out_csv, index=False)
    print("\n🧠 CNN Embedding Importance (Top 10)")
    print(importance_df.head(10))
