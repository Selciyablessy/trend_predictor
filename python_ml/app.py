import os
import pandas as pd
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from PIL import Image

# ================================
# OFFLINE AI VISION (BLIP)
# ================================
from transformers import BlipProcessor, BlipForConditionalGeneration
import torch

# Load BLIP model once at startup
print("🔄 Loading Offline AI Vision Model (BLIP)...")
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-base")
vision_model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-base")
print("✅ Offline AI Vision Model Loaded!")

# ================================
# APP SETUP
# ================================
app = Flask(__name__)
CORS(app)

# ================================
# HOME ROUTE
# ================================
@app.route("/")
def home():
    return "Flask backend with OFFLINE AI Vision is running 🚀"

# ================================
# LOAD DATA
# ================================
print("📂 Loading combined dataset...")
data = pd.read_csv("combined_data.csv")
data = data.fillna("Unknown")

# ================================
# FEATURE ENGINEERING
# ================================
data["engagement_score"] = data["likes"] + data["comments"] + data["shares"]
data["post_time"] = pd.to_datetime(data["post_time"], errors="coerce")

def label_trend(score):
    if score > 5000:
        return "HIGH"
    elif score > 2000:
        return "MEDIUM"
    else:
        return "LOW"

data["trend_label"] = data["engagement_score"].apply(label_trend)

# ================================
# ENCODING
# ================================
le_platform = LabelEncoder()
le_post_type = LabelEncoder()
le_day = LabelEncoder()
le_sentiment = LabelEncoder()

data["platform"] = data["platform"].astype(str)
data["post_type"] = data["post_type"].astype(str)
data["post_day"] = data["post_day"].astype(str)
data["sentiment_score"] = data["sentiment_score"].astype(str)

data["platform_enc"] = le_platform.fit_transform(data["platform"])
data["post_type_enc"] = le_post_type.fit_transform(data["post_type"])
data["day_enc"] = le_day.fit_transform(data["post_day"])
data["sentiment_enc"] = le_sentiment.fit_transform(data["sentiment_score"])

# ================================
# MODEL 1: TREND CLASSIFIER
# ================================
X = data[[
    "platform_enc", "post_type_enc", "day_enc",
    "sentiment_enc", "likes", "comments", "shares", "engagement_score"
]]
y = data["trend_label"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = RandomForestClassifier(n_estimators=50, random_state=42)
model.fit(X_train, y_train)

print("📈 Trend Model Accuracy:", model.score(X_test, y_test))

# ================================
# MODEL 2: ENGAGEMENT PREDICTORS
# ================================
X_eng = data[["platform_enc", "post_type_enc", "day_enc", "sentiment_enc"]]

likes_model = RandomForestRegressor(n_estimators=50, random_state=42)
comments_model = RandomForestRegressor(n_estimators=50, random_state=42)
shares_model = RandomForestRegressor(n_estimators=50, random_state=42)

likes_model.fit(X_eng, data["likes"])
comments_model.fit(X_eng, data["comments"])
shares_model.fit(X_eng, data["shares"])

print("🤖 Engagement Prediction Models Trained")

# ================================
# OFFLINE AI IMAGE INSIGHT
# ================================
def ai_generate_insight_offline(image_file, caption, platform, trend_level, engagement_range):
    try:
        image = Image.open(image_file).convert("RGB")

        inputs = processor(image, return_tensors="pt")
        output = vision_model.generate(**inputs)
        image_description = processor.decode(output[0], skip_special_tokens=True)

        insight = (
            f"This image appears to show {image_description}. "
            f"Based on its visual style, the post is likely to perform "
            f"{'very well' if trend_level == 'HIGH' else 'moderately well' if trend_level == 'MEDIUM' else 'less effectively'} on {platform}. "
            f"To improve engagement, consider refining the caption with emotional keywords, trending hashtags, and a stronger call-to-action. "
            f"Expected engagement is around {engagement_range}."
        )

        return insight

    except Exception as e:
        print("❌ Offline AI Error:", str(e))
        return "AI image analysis is currently unavailable."

# ================================
# SAFE ENCODING (FIX UNSEEN LABEL ERROR)
# ================================
def safe_encode(encoder, value):
    if value not in encoder.classes_:
        return encoder.transform([encoder.classes_[0]])[0]
    return encoder.transform([value])[0]

# ================================
# AFTER POSTING
# ================================
@app.route("/predict_post", methods=["POST"])
def predict_post():
    try:
        caption = request.form.get("caption")
        file = request.files.get("image")
        platform = request.form.get("platform")
        post_type = request.form.get("post_type")
        day = request.form.get("day")
        sentiment = request.form.get("sentiment_score", "neutral")

        if not caption or not file:
            return jsonify({"error": "Image and caption required"}), 400

        # Encode safely
        p = safe_encode(le_platform, platform)
        t = safe_encode(le_post_type, post_type)
        d = safe_encode(le_day, day)
        s = safe_encode(le_sentiment, sentiment)

        likes = float(request.form.get("likes", 0))
        comments = float(request.form.get("comments", 0))
        shares = float(request.form.get("shares", 0))

        engagement_score = likes + comments + shares
        prediction = model.predict([[p, t, d, s, likes, comments, shares, engagement_score]])[0]

        engagement_range = "80–95%" if prediction=="HIGH" else "50–79%" if prediction=="MEDIUM" else "10–49%"

        ai_text = ai_generate_insight_offline(file, caption, platform, prediction, engagement_range)

        result = {
            "mode": "after_posting",
            "trend_level": prediction,
            "expected_engagement": engagement_range,
            "ai_insight": ai_text
        }

        return jsonify(result)

    except Exception as e:
        print("❌ ERROR:", str(e))
        return jsonify({"error": "Internal server error", "details": str(e)}), 500

# ================================
# BEFORE POSTING
# ================================
@app.route("/predict_before", methods=["POST"])
def predict_before():
    try:
        caption = request.form.get("caption")
        file = request.files.get("image")
        platform = request.form.get("platform")
        post_type = request.form.get("post_type")
        day = request.form.get("day")
        sentiment = request.form.get("sentiment_score", "neutral")

        if not caption or not file:
            return jsonify({"error": "Image and caption required"}), 400

        # Encode safely
        p = safe_encode(le_platform, platform)
        t = safe_encode(le_post_type, post_type)
        d = safe_encode(le_day, day)
        s = safe_encode(le_sentiment, sentiment)

        # Predict engagement
        X_input = [[p, t, d, s]]
        pred_likes = int(likes_model.predict(X_input)[0])
        pred_comments = int(comments_model.predict(X_input)[0])
        pred_shares = int(shares_model.predict(X_input)[0])

        engagement_score = pred_likes + pred_comments + pred_shares
        prediction = model.predict([[p, t, d, s, pred_likes, pred_comments, pred_shares, engagement_score]])[0]

        engagement_range = "80–95%" if prediction=="HIGH" else "50–79%" if prediction=="MEDIUM" else "10–49%"

        ai_text = ai_generate_insight_offline(file, caption, platform, prediction, engagement_range)

        result = {
            "mode": "before_posting",
            "predicted_likes": pred_likes,
            "predicted_comments": pred_comments,
            "predicted_shares": pred_shares,
            "trend_level": prediction,
            "expected_engagement": engagement_range,
            "ai_insight": ai_text
        }

        return jsonify(result)

    except Exception as e:
        print("❌ ERROR:", str(e))
        return jsonify({"error": "Internal server error", "details": str(e)}), 500
# ================================
# GRAPH DATA API
# ================================
@app.route("/graph-data", methods=["GET"])
def graph_data():
    try:
        # Group by platform and calculate averages
        platform_stats = data.groupby("platform").agg({
            "likes": "mean",
            "comments": "mean",
            "shares": "mean",
            "engagement_score": "mean"
        }).reset_index()

        result = {
            "platforms": platform_stats["platform"].tolist(),
            "likes": platform_stats["likes"].round(0).astype(int).tolist(),
            "comments": platform_stats["comments"].round(0).astype(int).tolist(),
            "shares": platform_stats["shares"].round(0).astype(int).tolist(),
            "engagement": platform_stats["engagement_score"].round(0).astype(int).tolist()
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ================================
# RUN SERVER
# ================================
if __name__ == "__main__":
    app.run(port=5000, debug=False)
