import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import sys
import json
import mysql.connector
import os

CACHE_FILE = "reco_cache.json"

def load_cache():
    if os.path.exists(CACHE_FILE):
        with open(CACHE_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}

def save_cache(cache):
    with open(CACHE_FILE, "w", encoding="utf-8") as f:
        json.dump(cache, f, ensure_ascii=False)

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Chaimanour@22",
    database="sportzone"
)


products = pd.read_sql("SELECT * FROM products", conn)
products.columns = products.columns.str.strip()


views = pd.read_sql("SELECT * FROM product_views", conn)
views.columns = views.columns.str.strip()

def recommend_for_user(user_id, top_n=5):
    cache = load_cache()
    user_views_df = views[views["user_id"] == user_id]
    user_views = user_views_df["product_id"].tolist()
    
    last_view = user_views_df["date"].max() if "date" in user_views_df.columns else ""
    cache_key = f"{user_id}:{','.join(map(str, user_views))}:{last_view}"
    if cache_key in cache:
        return cache[cache_key]

    
    products["profile"] = (
        products["category"].astype(str) + " " +
        products["description"].astype(str)
    )

    vectorizer = TfidfVectorizer()
    product_embeddings = vectorizer.fit_transform(products["profile"])

    
    user_product_ids = np.array(user_views)
    if len(user_product_ids) == 0:
        recs = products.sample(top_n)
        recs["score"] = 0
        result = recs[["id", "name", "score"]].to_dict(orient="records")
        cache[cache_key] = result
        save_cache(cache)
        return result

    user_indices = products[products["id"].isin(user_product_ids)].index
    user_embedding = np.asarray(product_embeddings[user_indices].mean(axis=0)).reshape(1, -1)

    sims = cosine_similarity(user_embedding, product_embeddings).flatten()
    products["score"] = sims

    if "brand" in products.columns:
        viewed_brands = products[products["id"].isin(user_product_ids)]["brand"].unique()
        products["brand_bonus"] = products["brand"].apply(lambda b: 0.2 if b in viewed_brands else 0)
        products["score"] += products["brand_bonus"]

    viewed_cats = products[products["id"].isin(user_product_ids)]["category"].unique()
    products["cat_bonus"] = products["category"].apply(lambda c: 0.1 if c in viewed_cats else 0)
    products["score"] += products["cat_bonus"]

    
    recommendations = products[~products["id"].isin(user_product_ids)].sort_values("score", ascending=False)
    result = recommendations.head(top_n)[["id", "name", "score"]].to_dict(orient="records")
    cache[cache_key] = result
    save_cache(cache)
    return result

if __name__ == "__main__":
    user_id = int(sys.argv[1]) if len(sys.argv) > 1 else 7
    recos = recommend_for_user(user_id, top_n=5)
    print(json.dumps(recos, ensure_ascii=False))