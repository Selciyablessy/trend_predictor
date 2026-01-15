import pandas as pd

print("🔄 Loading datasets...")

# Load all datasets
data_df = pd.read_csv("data.csv")       # your main dataset
tweet_df = pd.read_csv("tweet.csv")     # twitter
youtube_df = pd.read_csv("youtube.csv") # youtube
ig_df = pd.read_csv("ig.csv")           # instagram
overall_df = pd.read_csv("overall.csv") # overall

# ================================
# STANDARDIZE DATA.CSV (Already correct)
# ================================
data_df = data_df[["post_id","platform","post_type","post_time","likes","comments","shares","post_day","sentiment_score"]]

# ================================
# STANDARDIZE TWITTER DATA
# ================================
twitter = pd.DataFrame()
twitter["post_id"] = tweet_df["TweetID"]
twitter["platform"] = "Twitter"
twitter["post_type"] = tweet_df["IsReshare"]
twitter["post_time"] = tweet_df["Hour"]
twitter["likes"] = tweet_df["Likes"]
twitter["comments"] = 0
twitter["shares"] = tweet_df["RetweetCount"]
twitter["post_day"] = tweet_df["Weekday"]
twitter["sentiment_score"] = tweet_df["Sentiment"]

# ================================
# STANDARDIZE YOUTUBE DATA
# ================================
youtube = pd.DataFrame()
youtube["post_id"] = youtube_df["video_id"]
youtube["platform"] = "YouTube"
youtube["post_type"] = youtube_df["category"]
youtube["post_time"] = youtube_df["upload_date"]
youtube["likes"] = youtube_df["likes"]
youtube["comments"] = youtube_df["comments"]
youtube["shares"] = 0
youtube["post_day"] = pd.to_datetime(youtube_df["upload_date"], errors="coerce").dt.day_name()
youtube["sentiment_score"] = "neutral"

# ================================
# STANDARDIZE INSTAGRAM DATA
# ================================
instagram = pd.DataFrame()
instagram["post_id"] = ig_df["post_id"]
instagram["platform"] = "Instagram"
instagram["post_type"] = ig_df["media_type"]
instagram["post_time"] = ig_df["upload_date"]
instagram["likes"] = ig_df["likes"]
instagram["comments"] = ig_df["comments"]
instagram["shares"] = ig_df["shares"]
instagram["post_day"] = "Unknown"
instagram["sentiment_score"] = "neutral"

# ================================
# STANDARDIZE OVERALL DATA
# ================================
overall = pd.DataFrame()
overall["post_id"] = overall_df["Post_ID"]
overall["platform"] = overall_df["Platform"]
overall["post_type"] = overall_df["Content_Type"]
overall["post_time"] = overall_df["Post_Date"]
overall["likes"] = overall_df["Likes"]
overall["comments"] = overall_df["Comments"]
overall["shares"] = overall_df["Shares"]
overall["post_day"] = "Unknown"
overall["sentiment_score"] = "neutral"

# ================================
# COMBINE ALL DATASETS
# ================================
final_data = pd.concat([data_df, twitter, youtube, instagram, overall], ignore_index=True)
final_data = final_data.fillna(0)

# ================================
# 🔥 FORMAT CATEGORICAL COLUMNS
# First letter capital, rest small
# ================================
def format_title_case(val):
    if isinstance(val, str):
        return val.strip().lower().capitalize()
    return val

columns_to_format = ["platform", "post_type", "post_day", "sentiment_score"]

for col in columns_to_format:
    if col in final_data.columns:
        final_data[col] = final_data[col].apply(format_title_case)

# ================================
# SAVE TO NEW FILE
# ================================
final_data.to_csv("combined_data.csv", index=False)

print("✅ All datasets merged successfully!")
print("📁 New file created: combined_data.csv")
print("📊 Total rows:", len(final_data))
