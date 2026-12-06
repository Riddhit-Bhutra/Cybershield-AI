"""
RECONSTRUCTED training script (the original notebook is not in the project report).

Produces the three files App.py loads from this folder:
    ML/xgb_calibrated.pkl   - calibrated XGBoost classifier
    ML/label_encoder.pkl    - class names: benign / defacement / malware / phishing
    ML/tld_encoder.pkl      - encoder for the URL's top-level domain

Real training (recommended):
    1. Download the Kaggle dataset "Malicious URLs dataset" (file malicious_phish.csv,
       columns: url,type  - types: benign, defacement, phishing, malware)
    2. cd ml-service
       python ML/train_model.py path/to/malicious_phish.csv
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import joblib
import pandas as pd
from sklearn.calibration import CalibratedClassifierCV
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from xgboost import XGBClassifier

from ML.features import extract_features

OUT_DIR = os.path.dirname(os.path.abspath(__file__))


def train(df: pd.DataFrame, out_dir: str = OUT_DIR, n_estimators: int = 300):
    """df needs columns: url, type"""
    df = df.dropna(subset=["url", "type"]).drop_duplicates(subset=["url"]).reset_index(drop=True)
    print(f"Extracting features for {len(df)} URLs ...")
    feats = pd.DataFrame([extract_features(u) for u in df["url"]])
    feats = feats.drop(columns=["url"])

    tld_encoder = LabelEncoder().fit(feats["tld"].astype(str))
    feats["tld"] = tld_encoder.transform(feats["tld"].astype(str))

    le = LabelEncoder().fit(df["type"])
    y = le.transform(df["type"])

    X_train, X_test, y_train, y_test = train_test_split(
        feats, y, test_size=0.2, random_state=42, stratify=y
    )

    base = XGBClassifier(
        n_estimators=n_estimators,
        max_depth=8,
        learning_rate=0.1,
        subsample=0.9,
        colsample_bytree=0.9,
        tree_method="hist",
        eval_metric="mlogloss",
        n_jobs=-1,
    )
    model = CalibratedClassifierCV(base, method="sigmoid", cv=3)
    print("Training (with probability calibration) ...")
    model.fit(X_train, y_train)

    print(classification_report(y_test, model.predict(X_test), target_names=le.classes_))

    joblib.dump(model, os.path.join(out_dir, "xgb_calibrated.pkl"))
    joblib.dump(le, os.path.join(out_dir, "label_encoder.pkl"))
    joblib.dump(tld_encoder, os.path.join(out_dir, "tld_encoder.pkl"))
    print("Saved xgb_calibrated.pkl, label_encoder.pkl, tld_encoder.pkl in", out_dir)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    data = pd.read_csv(sys.argv[1])
    data = data.rename(columns={"label": "type"})
    train(data)
