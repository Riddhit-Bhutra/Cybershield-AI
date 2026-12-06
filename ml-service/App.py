from flask import Flask, request, jsonify
import joblib
import pandas as pd
from ML.features import extract_features

app = Flask(__name__)

# Load trained components
# xgb = joblib.load("ML/xgb_url_model.pkl")
xgb = joblib.load("ML/xgb_calibrated.pkl")  # ✅ use calibrated model

le = joblib.load("ML/label_encoder.pkl")
tld_encoder = joblib.load("ML/tld_encoder.pkl")


@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    url = data.get("url")
    if not url:
        return jsonify({"error": "Missing URL"}), 400

    try:
        # Extract features
        f = extract_features(url)
        df = pd.DataFrame([f])
        df = df.drop(columns=["url"], errors="ignore")

        # Encode TLD safely
        if "tld" in df.columns:
            if df["tld"].iloc[0] in tld_encoder.classes_:
                df["tld"] = tld_encoder.transform(df["tld"].astype(str))
            else:
                df["tld"] = -1  # Unknown TLD → safe fallback

        # Predict probabilities
        probs = xgb.predict_proba(df)[0]
        pred_class = probs.argmax()

        # Confidence check
        trusted_domains = ["google.com", "youtube.com", "facebook.com", "amazon.com", "microsoft.com"]

        if any(td in url for td in trusted_domains):
            label = "benign"
        elif probs[pred_class] < 0.94:
            label = "benign"
        else:
            label = le.inverse_transform([pred_class])[0]

        # if probs[pred_class] < 0.996:
        #     label = "benign"  # Default to safe if not confident
        # else:
        #     label = le.inverse_transform([pred_class])[0]

        return jsonify({
            "url": url,
            "prediction": label,
            "probabilities": probs.tolist(),
            "classes": le.classes_.tolist()
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True)
