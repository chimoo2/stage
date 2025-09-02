from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import mysql.connector
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re
from difflib import get_close_matches

app = Flask(__name__)
CORS(app)

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Chaimanour@22",
    database="sportzone"
)

def get_products():
    products = pd.read_sql("SELECT * FROM products", conn)
    products.columns = products.columns.str.strip()
    return products

def fuzzy_match(word, choices, cutoff=0.7):
    matches = get_close_matches(word, choices, n=1, cutoff=cutoff)
    return matches[0] if matches else word

def extract_user_profile(message):
    msg = message.lower()
   
    keywords = [
        "protéine", "whey", "sèche", "vêtement", "femme", "musculation", "accessoire", "banc", "disque", "haltère",
        "abdos", "triceps", "dos", "chaussure", "vegan", "gluten", "ensemble", "bordeaux", "maison", "chocolat", "pack"
    ]
    words = msg.split()
    corrected = [fuzzy_match(w, keywords) for w in words]
    msg = " ".join(corrected)

    profile = {
        "goal": None,
        "intolerances": [],
        "frequency": None,
        "gender": None,
        "category": None,
        "raw_message": msg
    }
  
    if "muscle" in msg or "musculation" in msg or "prendre du muscle" in msg:
        profile["goal"] = "muscle"
    elif "perdre du poids" in msg or "mincir" in msg or "maigrir" in msg:
        profile["goal"] = "weight_loss"
    elif "endurance" in msg or "cardio" in msg:
        profile["goal"] = "endurance"
   
    if any(word in msg for word in ["protéine", "whey", "sèche", "protein"]):
        profile["category"] = "proteins"
    elif any(word in msg for word in ["vêtement", "t-shirt", "pantalon", "brassière", "ensemble", "clothes", "femme", "homme"]):
        profile["category"] = "clothes"
    elif any(word in msg for word in ["machine", "banc", "disque", "accessoire", "haltère", "abdos", "triceps", "dos"]):
        profile["category"] = "machines"
    elif any(word in msg for word in ["chaussure", "shoes"]):
        profile["category"] = "shoes"
    
    if "lactose" in msg or "lactose intolerant" in msg:
        profile["intolerances"].append("lactose")
    if "gluten" in msg or "gluten intolerant" in msg:
        profile["intolerances"].append("gluten")
    if "vegan" in msg:
        profile["intolerances"].append("animal")
    
    freq_match = re.search(r"(\d+)\s*x\s*(par|a)?\s*(semaine|week)", msg)
    if freq_match:
        profile["frequency"] = int(freq_match.group(1))
    
    if "femme" in msg:
        profile["gender"] = "femme"
    elif "homme" in msg:
        profile["gender"] = "homme"
    return profile

def filter_by_profile(products, profile):
    msg = profile.get("raw_message", "").lower()
    #
    if "protéines pour la sèche" in msg or ("protéine" in msg and "sèche" in msg):
        products = products[
            products["category"].str.contains("proteins", case=False) &
            (products["name"].str.contains("sèche", case=False) | products["description"].str.contains("sèche", case=False))
        ]
    elif "vêtements pour femme" in msg or ("vêtement" in msg and "femme" in msg):
        products = products[
            products["category"].str.contains("clothes", case=False) &
            (products["name"].str.contains("femme", case=False) | products["description"].str.contains("femme", case=False))
        ]
    elif ("accessoire" in msg or "accessoires" in msg) and ("musculation" in msg or "maison" in msg):
        products = products[
            products["category"].str.contains("machines|accessoires", case=False) &
            (
                products["description"].str.contains("musculation|maison", case=False) |
                products["name"].str.contains("musculation|maison|accessoire", case=False)
            )
        ]
    elif "banc de musculation" in msg:
        products = products[
            products["name"].str.contains("banc", case=False) | products["description"].str.contains("banc", case=False)
        ]
    elif "whey" in msg and "chocolat" in msg:
        products = products[
            products["name"].str.contains("whey", case=False) &
            products["name"].str.contains("chocolat", case=False)
        ]
    elif "protéines vegan" in msg or ("protéine" in msg and "vegan" in msg):
        products = products[
            products["category"].str.contains("proteins", case=False) &
            products["description"].str.contains("vegan", case=False)
        ]
    elif "disques de musculation" in msg or ("disque" in msg and "musculation" in msg):
        products = products[
            products["name"].str.contains("disque", case=False) | products["description"].str.contains("disque", case=False)
        ]
    elif "tapis de yoga" in msg:
        products = products[
            products["name"].str.contains("tapis", case=False) | products["description"].str.contains("yoga", case=False)
        ]
    elif "chaussures de sport" in msg or ("chaussure" in msg and "sport" in msg):
        products = products[
            products["category"].str.contains("shoes", case=False) | products["name"].str.contains("chaussure", case=False)
        ]
    elif "pack protéines solde" in msg:
        products = products[
            products["name"].str.contains("pack", case=False) &
            products["name"].str.contains("protéine", case=False) &
            products["name"].str.contains("solde", case=False)
        ]
    elif "brassière de sport" in msg:
        products = products[
            products["name"].str.contains("brassière", case=False)
        ]
    elif "accessoires pour triceps" in msg or ("accessoire" in msg and "triceps" in msg):
        products = products[
            products["category"].str.contains("machines|accessoires", case=False) &
            products["description"].str.contains("triceps", case=False)
        ]
    elif "banc à biceps" in msg:
        products = products[
            products["name"].str.contains("biceps", case=False) | products["description"].str.contains("biceps", case=False)
        ]
    elif "vêtements respirants" in msg or ("vêtement" in msg and "respirant" in msg):
        products = products[
            products["category"].str.contains("clothes", case=False) &
            products["description"].str.contains("respirant", case=False)
        ]
    elif "accessoires pour le dos" in msg or ("accessoire" in msg and "dos" in msg):
        products = products[
            products["category"].str.contains("machines|accessoires", case=False) &
            products["description"].str.contains("dos", case=False)
        ]
    elif "protéines sans gluten" in msg or ("protéine" in msg and "sans gluten" in msg):
        products = products[
            products["category"].str.contains("proteins", case=False) &
            ~products["description"].str.contains("gluten", case=False)
        ]
    elif "ensemble sport bordeaux" in msg:
        products = products[
            products["name"].str.contains("ensemble", case=False) &
            products["name"].str.contains("bordeaux", case=False)
        ]
    elif "accessoires pour abdos" in msg or ("accessoire" in msg and "abdos" in msg):
        products = products[
            products["category"].str.contains("machines|accessoires", case=False) &
            products["description"].str.contains("abdos", case=False)
        ]
    else:
       
        if profile.get("category") == "proteins":
            products = products[
                products["category"].str.contains("proteins", case=False) |
                products["name"].str.contains("protéine|whey|sèche|protein", case=False)
            ]
        elif profile.get("category") == "clothes":
            products = products[
                products["category"].str.contains("clothes", case=False) |
                products["name"].str.contains("t-shirt|pantalon|brassière|ensemble|veste|sweat", case=False)
            ]
        elif profile.get("category") == "machines":
            products = products[
                products["category"].str.contains("machines|accessoires", case=False) |
                products["name"].str.contains("banc|disque|haltère|accessoire|abdos|triceps|dos", case=False)
            ]
        elif profile.get("category") == "shoes":
            products = products[
                products["category"].str.contains("shoes", case=False) |
                products["name"].str.contains("chaussure|shoes", case=False)
            ]
       
        elif profile["goal"]:
            if profile["goal"] == "muscle":
                products = products[
                    products["category"].str.contains("protein|muscle|supplement", case=False) |
                    products["description"].str.contains("muscle|protéine|protein", case=False)
                ]
            elif profile["goal"] == "weight_loss":
                products = products[
                    products["category"].str.contains("weight|minceur|fat|brûleur", case=False) |
                    products["description"].str.contains("minceur|perte de poids|brûleur", case=False)
                ]
            elif profile["goal"] == "endurance":
                products = products[
                    products["category"].str.contains("endurance|cardio", case=False) |
                    products["description"].str.contains("endurance|cardio", case=False)
                ]
        
        for intolerance in profile["intolerances"]:
            products = products[
                ~products["description"].str.contains(intolerance, case=False) &
                ~products["name"].str.contains(intolerance, case=False)
            ]
        if profile["gender"]:
            products = products[
                products["name"].str.contains(profile["gender"], case=False) |
                products["description"].str.contains(profile["gender"], case=False)
            ]
        
        if "stock" in products.columns:
            products = products[products["stock"] > 0]
    return products

@app.route("/api/assistant", methods=["POST"])
def assistant():
    data = request.get_json()
    message = data.get("message", "")
    products = get_products()
    user_profile = extract_user_profile(message)
    filtered_products = filter_by_profile(products, user_profile)

   
    products_to_score = filtered_products if not filtered_products.empty else products

    products_to_score["profile"] = (
        products_to_score["name"].astype(str) + " " +
        products_to_score["category"].astype(str) + " " +
        products_to_score["description"].astype(str)
    )

    vectorizer = TfidfVectorizer()
    tfidf_matrix = vectorizer.fit_transform(products_to_score["profile"].tolist() + [message])
    user_vec = tfidf_matrix[-1]
    product_vecs = tfidf_matrix[:-1]

    sims = cosine_similarity(user_vec, product_vecs).flatten()
    products_to_score["score"] = sims

    filtered = products_to_score.sort_values("score", ascending=False)
    top = filtered.head(3)

  
    intro = "Voici les meilleurs produits pour ton objectif : "
    if user_profile.get("category") == "proteins":
        intro = "Voici les meilleures protéines adaptées à ta demande :"
    elif user_profile.get("category") == "clothes":
        intro = "Voici les vêtements de sport adaptés à ta demande :"
    elif user_profile.get("category") == "machines":
        intro = "Voici les machines et accessoires adaptés à ta demande :"
    elif user_profile.get("category") == "shoes":
        intro = "Voici les chaussures de sport recommandées :"
    elif user_profile["goal"] == "muscle":
        intro += "prise de muscle."
    elif user_profile["goal"] == "weight_loss":
        intro += "perte de poids."
    elif user_profile["goal"] == "endurance":
        intro += "endurance."
    else:
        intro = "Voici les produits les plus adaptés à ta demande :"
    if user_profile["intolerances"]:
        intro += " (sans " + ", ".join(user_profile["intolerances"]) + ")"
    if user_profile["frequency"]:
        intro += f" Pour {user_profile['frequency']} séances par semaine."
    if user_profile["gender"]:
        intro += f" Spécial {user_profile['gender']}."

    results = []
    for _, p in top.iterrows():
        desc_parts = []
        if p.get("brand"):
            desc_parts.append(f"Marque : {p['brand']}")
        desc_parts.append(f"Description : {p['description']}" if p["description"] else "")
        desc_parts.append(f"Catégorie : {p['category']}")
        desc_parts.append(f"Prix : {p['price']} €")
        desc = " | ".join([part for part in desc_parts if part])

        results.append({
            "id": int(p["id"]),
            "name": p["name"],
            "price": float(p["price"]),
            "category": p["category"],
            "brand": p["brand"] if "brand" in p and p["brand"] else "",
            "imageUrl": p["imageUrl"] if "imageUrl" in p and p["imageUrl"] else "",
            "description": desc,
            "score": float(p["score"])
        })

    return jsonify({
        "intro": intro,
        "products": results
    })

if __name__ == "__main__":
    app.run(port=5001)