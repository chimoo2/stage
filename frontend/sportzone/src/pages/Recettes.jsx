import React, { useState } from "react";
import Header1 from "../components/header/Header1";
import Header2 from "../components/header/Header2";
import Header from "../components/header/Header3";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import CloseIcon from "@mui/icons-material/Close";

// Tableau des recettes
const recipes = [
  {
    id: 1,
    name: "Choco Cups",
    image: "/images/dishes/r1.jpg",
    description: "Cups chocolat healthy aux fruits secs.",
    ingredients: ["Chocolat noir", "Amandes", "Noisettes", "Fruits rouges"],
    type: "Sweets"
  },
  {
    id: 2,
    name: "Muffins Protéinés",
    image: "/images/dishes/r2.jpg",
    description: "Muffins moelleux riches en protéines.",
    ingredients: ["Farine d’avoine", "Œufs", "Protéine en poudre", "Noix"],
    type: "Sweets"
  },
  {
    id: 3,
    name: "Cake healthy",
    image: "/images/dishes/r3.jpg",
    description: "Cake léger à la banane et fruits rouges.",
    ingredients: ["Banane", "Fruits rouges", "Farine complète", "Œufs"],
    type: "Sweets"
  },
  {
    id: 4,
    name: "Choco Shake",
    image: "/images/dishes/r4.jpg",
    description: "Milkshake chocolat protéiné.",
    ingredients: ["Lait végétal", "Cacao", "Protéine", "Banane"],
    type: "Drinks"
  },
  {
    id: 5,
    name: "Pancakes Fraise",
    image: "/images/dishes/r5.jpg",
    description: "Pancakes healthy à la fraise.",
    ingredients: ["Farine d’avoine", "Œufs", "Fraises", "Lait"],
    type: "Sweets"
  },
  {
    id: 6,
    name: "Glace healthy",
    image: "/images/dishes/r6.jpg",
    description: "Glace maison sans sucre ajouté.",
    ingredients: ["Yaourt", "Fruits", "Menthe"],
    type: "Sweets"
  },
  {
    id: 7,
    name: "Smoothie Fraise",
    image: "/images/dishes/r7.jpg",
    description: "Smoothie frais et vitaminé.",
    ingredients: ["Fraises", "Banane", "Lait végétal"],
    type: "Drinks"
  },
  {
    id: 8,
    name: "Salade de carottes",
    image: "/images/dishes/r8.jpg",
    description: "Salade croquante et légère.",
    ingredients: ["Carottes", "Citron", "Huile d’olive"],
    type: "Salts"
  },
  {
    id: 9,
    name: "Pancakes salés",
    image: "/images/dishes/r9.jpg",
    description: "Pancakes salés aux légumes.",
    ingredients: ["Farine", "Œufs", "Légumes", "Lait"],
    type: "Salts"
  },
  {
    id: 10,
    name: "Omelette muffins",
    image: "/images/dishes/r10.jpg",
    description: "Mini omelettes aux légumes.",
    ingredients: ["Œufs", "Légumes", "Feta"],
    type: "Salts"
  },
  {
    id: 11,
    name: "Burger healthy",
    image: "/images/dishes/r11.jpg",
    description: "Burger maison version saine.",
    ingredients: ["Pain complet", "Steak", "Légumes", "Fromage allégé"],
    type: "Salts"
  },
  {
    id: 12,
    name: "Salade crevettes",
    image: "/images/dishes/r12.jpg",
    description: "Salade fraîche aux crevettes.",
    ingredients: ["Crevettes", "Salade", "Avocat", "Citron"],
    type: "Salts"
  },
  {
    id: 13,
    name: "Salade poulet",
    image: "/images/dishes/r13.jpg",
    description: "Salade complète au poulet.",
    ingredients: ["Poulet", "Salade", "Tomate", "Oignon"],
    type: "Salts"
  },
  {
    id: 14,
    name: "Burger oignon",
    image: "/images/dishes/r14.jpg",
    description: "Burger maison à l’oignon.",
    ingredients: ["Pain complet", "Steak", "Oignon", "Salade"],
    type: "Salts"
  },
  {
    id: 15,
    name: "Burger tomate",
    image: "/images/dishes/r15.jpg",
    description: "Burger maison à la tomate.",
    ingredients: ["Pain complet", "Steak", "Tomate", "Salade"],
    type: "Salts"
  },
  {
    id: 16,
    name: "Soupe verte",
    image: "/images/dishes/rf.jpg",
    description: "Soupe détox aux légumes verts.",
    ingredients: ["Courgette", "Brocoli", "Épinards", "Crème légère"],
    type: "Salts"
  }
];

const Recettes = () => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeFilter, setRecipeFilter] = useState("All");

  const filteredRecipes = recipes.filter(
    r => recipeFilter === "All" || r.type === recipeFilter
  );

  return (
    <>
      <Header1 />
      <Header2 />
      <Header />
      <main className="shop-page">
        <div className="shop-wrapper">
         <h1
    style={{
      fontSize: "2.8rem",
      fontWeight: 900,
      letterSpacing: "2px",
      textAlign: "center",
      background: "linear-gradient(90deg, #D23F57 60%, #FFD600 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "10px",
      marginTop: "0",
      textShadow: "0 2px 12px #ffd60033",
      position: "relative",
    }}
  >
    Recipes
    <span
      style={{
        display: "block",
        margin: "12px auto 0 auto",
        width: "70px",
        height: "5px",
        borderRadius: "3px",
        background: "linear-gradient(90deg, #D23F57 60%, #FFD600 100%)",
        opacity: 0.8,
      }}
    ></span>
  </h1>
          <nav className="shop-filters" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <button className={recipeFilter === "All" ? "active" : ""} onClick={() => setRecipeFilter("All")}>All</button>
            <button className={recipeFilter === "Sweets" ? "active" : ""} onClick={() => setRecipeFilter("Sweets")}>Sweets</button>
            <button className={recipeFilter === "Salts" ? "active" : ""} onClick={() => setRecipeFilter("Salts")}>Salts</button>
            <button className={recipeFilter === "Drinks" ? "active" : ""} onClick={() => setRecipeFilter("Drinks")}>Drinks</button>
          </nav>
          <section className="recipes-grid" style={{ marginTop: 0 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(220px, 1fr))",
                gap: 36,
                justifyItems: "center",
                alignItems: "start",
                padding: "0 12px"
              }}
            >
              {filteredRecipes.map(recipe => (
                <div
                  key={recipe.id}
                  style={{
                    border: "none",
                    borderRadius: 22,
                    padding: 0,
                    width: "100%",
                    background: "linear-gradient(135deg, #fff 70%, #ffe6ea 100%)",
                    cursor: "pointer",
                    textAlign: "center",
                    boxShadow: "0 4px 24px 0 rgba(210,63,87,0.10)",
                    transition: "transform 0.18s, box-shadow 0.18s",
                    position: "relative",
                    overflow: "hidden"
                  }}
                  onClick={() => setSelectedRecipe(recipe)}
                  onMouseOver={e => {
                    e.currentTarget.style.transform = "scale(1.045)";
                    e.currentTarget.style.boxShadow = "0 8px 32px 0 rgba(210,63,87,0.18)";
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 24px 0 rgba(210,63,87,0.10)";
                  }}
                >
                  <div style={{
                    width: "100%",
                    height: 170,
                    overflow: "hidden",
                    borderTopLeftRadius: 22,
                    borderTopRightRadius: 22,
                    background: "#fafafa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.25s",
                      }}
                      onMouseOver={e => e.currentTarget.style.transform = "scale(1.07)"}
                      onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
                    />
                  </div>
                  <h3 style={{
                    margin: "18px 0 10px 0",
                    fontSize: 20,
                    color: "#d23f57",
                    fontWeight: 700,
                    letterSpacing: 0.5
                  }}>{recipe.name}</h3>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Modal open={!!selectedRecipe} onClose={() => setSelectedRecipe(null)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: 350, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, p: 4
        }}>
          {selectedRecipe && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ margin: 0 }}>{selectedRecipe.name}</h2>
                <CloseIcon style={{ cursor: "pointer" }} onClick={() => setSelectedRecipe(null)} />
              </div>
              <img src={selectedRecipe.image} alt={selectedRecipe.name} style={{ width: "100%", borderRadius: 8, margin: "16px 0" }} />
              <div style={{ fontWeight: 500, color: "#d23f57", marginBottom: 8 }}>Ingrédients :</div>
              <ul style={{ margin: 0, paddingLeft: 18, marginBottom: 8 }}>
                {selectedRecipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
              <div style={{ color: "#555" }}>{selectedRecipe.description}</div>
            </>
          )}
        </Box>
      </Modal>
    </>
  );
};

export default Recettes;