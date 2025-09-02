import React, { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Link as RouterLink } from "react-router-dom";
import "../styles/Shop.css";
import Header1 from "../components/header/Header1";
import Header2 from "../components/header/Header2";
import Header from "../components/header/Header3";
import { useCart } from "../context/CartContext";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import CloseIcon from "@mui/icons-material/Close";
import Slider from "@mui/material/Slider";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Footer from "../components/Footer/Fouter";



const filenames = [
  "1.jpg","2.jpg","3.jpg","4.png","25052-1.jpg","25671.jpg","25742.jpg","25952.jpg","25968.jpg","26109.png",
  "26264.jpg","26383.jpg","26678.jpg","27422.jpg","28357.jpg","28478.jpg","28531.jpg","28579.jpg","28670.jpg",
  "29563.jpg","29597.jpg","29600.jpg","29604.jpg","29783.jpg","29834.jpg","31414.jpg",
  "access1.jpg","access2.jpg","access3.jpg","access4.jpg","access5.jpg","access6.jpg",
  "banc1.jpg","banc2.jpg","banc3.jpg","banc4.jpg","banc5.jpg","banc6.jpg",
  "disque1.jpg","disque2.jpg","disque3.jpg","disque4.jpg","disque5.jpg","disque6.jpg",
  "femme1 (2).jpg","femme2.jpg","femme3.jpg","femme4.jpg","femme5.jpg","femme6.jpg",
  "haltere.jpg","haltere2.jpg","haltere3.jpg","haltere4.jpg","haltere5.jpg","haltere6.jpg",
  "seche9.jpg","seche10.jpg","seche11.jpg","seche12.jpg","sm.jpg",
  "whey1.jpg","whey2.jpg","whey3.jpg","whey4.jpg","whey5.jpg","whey6.jpg","whey7.jpg","whey8.jpg","whey9.jpg","whey10.jpg","whey11.jpg","whey12.jpg","solde.jpg","solde1.jpg","solde2.jpg"
];


function guessCategory(filename) {
  const f = filename.toLowerCase();
  if (f.includes("whey") || f.includes("seche")) return "proteins";
  if (f.includes("access") || f.includes("banc") || f.includes("disque") || f.includes("haltere") || f.includes("sm")) return "machines";
  return "clothes";
}


function guessSubType(filename) {
  const f = filename.toLowerCase();
  if (f.includes("haltere")) return "Haltère";
  if (f.includes("disque")) return "Disque";
  if (f.includes("banc")) return "Banc";
  if (f.includes("access")) return "Accessoire";
  if (f.includes("seche")) return "Sèche";
  if (f.includes("whey")) return "Gain";
  return null;
}


function guessGender(filename) {
  const f = filename.toLowerCase();
  if (f.includes("femme")) return "femme";
  return "homme";
}


const productDetails = {
  "1.jpg": {
    name: "Short de sport noir",
    brand: "Nike",
    description: "Short léger et respirant, idéal pour les entraînements et le sport en extérieur."
  },
  "2.jpg": {
    name: "Legging de sport noir",
    brand: "Nike",
    description: "Legging ajusté offrant un bon maintien et une grande liberté de mouvement."
  },
  "3.jpg": {
    name: "Veste d’entraînement verte",
    brand: "Adidas",
    description: "Veste légère à manches longues, parfaite pour l’échauffement et les entraînements par temps frais."
  },
  "4.png": {
    name: "Pantalon de survêtement noir",
    brand: "Adidas",
    description: "Pantalon confortable en tissu doux, idéal pour le sport ou la détente."
  },
  "25052-1.jpg": {
    name: "Veste d’entraînement jaune et noire",
    brand: "Adidas",
    description: "Veste de sport demi-zip au design bicolore, adaptée aux séances intensives comme au port quotidien."
  },
  "25671.jpg": {
    name: "T-shirt de sport bleu marine",
    brand: "Adidas",
    description: "T-shirt léger et respirant, idéal pour l’entraînement ou un usage quotidien."
  },
  "25742.jpg": {
    name: "Pantalon de sport noir avec bandes blanches",
    brand: "Adidas",
    description: "Pantalon ajusté offrant confort et liberté de mouvement pour la course ou la salle."
  },
  "25952.jpg": {
    name: "Legging de sport noir",
    brand: "Adidas",
    description: "Legging moulant en tissu extensible, parfait pour les séances de sport intensives."
  },
  "25968.jpg": {
    name: "Ensemble survêtement bleu marine",
    brand: "Adidas",
    description: "Veste et pantalon assortis pour un look sportif complet, adapté à l’entraînement et au quotidien."
  },
  "26109.png": {
    name: "Veste d’entraînement bleu marine",
    brand: "Adidas",
    description: "Veste demi-zip avec col montant, conçue pour offrir confort et chaleur pendant l’effort."
  },
  "26264.jpg": {
    name: "Sweat à capuche gris clair",
    brand: "Adidas",
    description: "Sweat molletonné avec capuche et logo sur la manche, idéal pour un usage quotidien ou sportif."
  },
  "26383.jpg": {
    name: "T-shirt de sport bleu marine",
    brand: "Canterbury",
    description: "T-shirt technique respirant, conçu pour l’entraînement et la compétition."
  },
  "26678.jpg": {
    name: "Pantalon de sport noir à bandes blanches",
    brand: "Adidas",
    description: "Pantalon ajusté offrant confort et liberté de mouvement pour l’activité sportive."
  },
  "27422.jpg": {
    name: "Pantalon de sport noir classique",
    brand: "Adidas",
    description: "Modèle sobre et polyvalent, parfait pour la salle de sport ou un style décontracté."
  },
  "28357.jpg": {
    name: "Doudoune noire légère",
    brand: "Ellesse",
    description: "Veste matelassée chaude et légère, idéale pour la mi-saison."
  },
  "28478.jpg": {
    name: "Veste coupe-vent noire",
    brand: "Nike",
    description: "Veste légère résistante au vent, adaptée à la course et aux activités extérieures."
  },
  "28531.jpg": {
    name: "Sweat à capuche rouge",
    brand: "Nike SB",
    description: "Sweat molletonné chaud avec capuche et imprimé graphique."
  },
  "28579.jpg": {
    name: "Pantalon de survêtement noir avec logo orange",
    brand: "Nike",
    description: "Pantalon ajusté en tissu extensible, parfait pour l’échauffement et la détente."
  },
  "28670.jpg": {
    name: "Veste de sport grise avec détails verts",
    brand: "Adidas",
    description: "Veste zippée avec col montant et touches de couleur pour un style sportif moderne."
  },
  "29563.jpg": {
    name: "Pantalon de sport noir à bandes blanches",
    brand: "Adidas",
    description: "Pantalon polyvalent offrant confort et aisance de mouvement."
  },
  "29597.jpg": {
    name: "Sweat d’entraînement noir à bandes blanches",
    brand: "Adidas",
    description: "Sweat d’entraînement noir à manches longues avec trois bandes blanches sur les bras."
  },
  "29600.jpg": {
    name: "Sweat d’entraînement rouge à bandes blanches",
    brand: "Adidas",
    description: "Sweat d’entraînement rouge à manches longues avec trois bandes blanches sur les bras."
  },
  "29604.jpg": {
    name: "Sweat rouge à col rond",
    brand: "Adidas",
    description: "Sweat rouge à col rond avec bandes blanches sur les manches, idéal pour le sport."
  },
  "29783.jpg": {
    name: "Sweat zippé bleu marine",
    brand: "Nike",
    description: "Sweat zippé bleu marine à col montant, conçu pour l’entraînement et les loisirs."
  },
  "29834.jpg": {
    name: "Sweat à capuche gris et noir",
    brand: "Under Armour",
    description: "Sweat à capuche gris et noir pour un confort optimal lors des activités sportives."
  },
  "31414.jpg": {
    name: "Pantalon de survêtement noir bandes jaunes",
    brand: "Nike",
    description: "Pantalon de survêtement noir avec bandes latérales jaunes, coupe ajustée."
  },
  "access1.jpg": {
    name: "Élastique de musculation bleu",
    brand: "",
    description: "Élastique de musculation bleu, idéal pour le renforcement musculaire."
  },
  "access2.jpg": {
    name: "Poignées de push-up rouges et noires",
    brand: "",
    description: "Poignées de push-up rouges et noires pour l’entraînement au sol."
  },
  "access3.jpg": {
    name: "Pince à ressort Power Grip",
    brand: "Power Grip",
    description: "Pince à ressort pour musculation des mains et avant-bras."
  },
  "access4.jpg": {
    name: "Paire de mugs rouges isothermes",
    brand: "",
    description: "Paire de mugs rouges isothermes pour boisson chaude ou froide."
  },
  "access5.jpg": {
    name: "Roue abdominale",
    brand: "FitPro Gear",
    description: "Roue abdominale double pour renforcer les abdominaux, bras et épaules. Conçue avec des poignées antidérapantes pour un entraînement confortable et efficace."
  },
  "access6.jpg": {
    name: "Poignée de tirage",
    brand: "PowerGym",
    description: "Poignée de tirage en acier chromé pour exercices de dorsaux, triceps et biceps. Idéale pour machines de musculation et home gym."
  },
  "banc1.jpg": {
    name: "Banc de musculation plat",
    brand: "IronMax",
    description: "Banc de musculation plat robuste, conçu pour supporter de lourdes charges. Parfait pour le développé couché et autres exercices avec haltères ou barre."
  },
  "banc2.jpg": {
    name: "Banc plat compact",
    brand: "SportZone Essentials",
    description: "Banc de musculation compact et stable, idéal pour les entraînements à domicile avec un encombrement réduit."
  },
  "banc3.jpg": {
    name: "Banc de musculation avec support barre",
    brand: "TitanGym",
    description: "Banc de musculation multi-usage avec support pour barre intégré, permettant un entraînement complet du haut du corps."
  },
  "banc4.jpg": {
    name: "Banc lombaire",
    brand: "CoreFlex",
    description: "Banc à lombaires réglable pour le renforcement du bas du dos, des fessiers et des ischio-jambiers."
  },
  "banc5.jpg": {
    name: "Banc à biceps (Larry Scott)",
    brand: "MuscuTech",
    description: "Banc spécialisé pour l’isolation des biceps, avec assise rembourrée et support réglable pour un confort optimal."
  },
  "banc6.jpg": {
    name: "Banc de musculation incliné",
    brand: "FitZone Pro",
    description: "Banc inclinable pour développer les pectoraux supérieurs, épaules et triceps. Structure solide et coussins confortables."
  },
  "disque1.jpg": {
    name: "Disque de poids",
    brand: "HeavyLift",
    description: "Disque de fonte de haute qualité pour barres standards. Parfait pour la musculation progressive à domicile ou en salle."
  },
  "disque2.jpg": {
    name: "Disques avec fermeture rapide",
    brand: "QuickLock",
    description: "Paire de disques avec système de serrage rapide pour un changement de poids sécurisé et pratique."
  },
  "disque3.jpg": {
    name: "Disque noir 10 kg",
    brand: "SportZone Pro",
    description: "Disque de musculation en fonte avec revêtement anti-choc, idéal pour l’entraînement en salle ou à domicile."
  },
  "disque4.jpg": {
    name: "Disque jaune 15 kg",
    brand: "PowerLift Gear",
    description: "Disque robuste en fonte recouvert de caoutchouc, conçu pour un usage intensif et une longue durabilité."
  },
  "disque5.jpg": {
    name: "Disque bleu 20 kg",
    brand: "GymMaster Elite",
    description: "Disque haute performance, parfait pour le soulevé de poids lourds et compatible avec toutes les barres standards."
  },
  "disque6.jpg": {
    name: "Disque noir 15 kg",
    brand: "TitanFit",
    description: "Disque polyvalent avec poignées intégrées pour une prise en main facile et sécurisée."
  },
  "femme1 (2).jpg": {
    name: "Ensemble sport femme noir/orange",
    brand: "FitWear",
    description: "Tenue de sport technique pour femme, offrant confort et liberté de mouvement pour toutes les séances d’entraînement."
  },
  "femme2.jpg": {
    name: "Ensemble sport femme gris",
    brand: "ActiveMotion",
    description: "Ensemble de sport respirant et extensible, idéal pour le yoga, le fitness ou la course à pied."
  },
  "femme3.jpg": {
    name: "Ensemble sport femme bordeaux",
    brand: "ShapeUp",
    description: "Tenue élégante et confortable, fabriquée en tissu anti-transpiration pour des séances efficaces."
  },
  "femme4.jpg": {
    name: "Brassière sport femme noire",
    brand: "ProAthlete",
    description: "Brassière de sport à maintien optimal, conçue pour les entraînements intensifs et le confort prolongé."
  },
  "femme5.jpg": {
    name: "Survêtement femme rose/noir",
    brand: "SportStyle",
    description: "Ensemble chaud et décontracté parfait pour l’échauffement ou les journées sportives en extérieur."
  },
  "femme6.jpg": {
    name: "Ensemble sport femme noir/blanc",
    brand: "FlexFit",
    description: "Ensemble léger et respirant, offrant une excellente liberté de mouvement pour le fitness ou la danse."
  }
  ,  "solde.jpg": {
    name: "Pack sport homme solde",
    brand: "SportZone",
    description: "Pack complet de vêtements de sport pour homme en promotion : confort, style et performance réunis."
  },
  "solde2.jpg": {
    name: "Nike ZoomX",
    brand: "Nike",
    description: "Chaussures de running ultra légères et dynamiques, idéales pour la course à pied et l'entraînement intensif."
  },
  "solde1.jpg": {
    name: "Pack protéines solde",
    brand: "SportZone Nutrition",
    description: "Pack spécial solde : whey, BCAA et accessoires pour booster vos entraînements et votre récupération."
  },
  
  "whey1.jpg": {
    name: "Whey Protéine Vanille",
    brand: "Optimum Nutrition",
    description: "Whey protéine goût vanille, idéale pour la récupération et la prise de muscle."
  },
  "whey2.jpg": {
    name: "Whey Protéine Chocolat",
    brand: "MyProtein",
    description: "Whey protéine goût chocolat, assimilation rapide, parfaite après l'entraînement."
  },
  "whey3.jpg": {
    name: "Whey Protéine Fraise",
    brand: "Scitec Nutrition",
    description: "Whey goût fraise, riche en BCAA, favorise la croissance musculaire."
  },
  "whey4.jpg": {
    name: "Whey Isolate Nature",
    brand: "BiotechUSA",
    description: "Whey isolate pure, sans arôme, pour une nutrition sportive optimale."
  },
  "whey5.jpg": {
    name: "Whey Protéine Cookies",
    brand: "Eric Favre",
    description: "Whey goût cookies, texture onctueuse, idéale pour les collations protéinées."
  },
  "whey6.jpg": {
    name: "Whey Protéine Café",
    brand: "Eiyolab",
    description: "Whey goût café, booste l'énergie et la récupération musculaire."
  },
  "whey7.jpg": {
    name: "Whey Protéine Banane",
    brand: "QNT",
    description: "Whey goût banane, riche en protéines et faible en sucres."
  },
  "whey8.jpg": {
    name: "Whey Protéine Caramel",
    brand: "Nutrimuscle",
    description: "Whey goût caramel, idéale pour la prise de masse sèche."
  },
  "whey9.jpg": {
    name: "Whey Protéine Pistache",
    brand: "Foodspring",
    description: "Whey goût pistache, protéines de haute qualité pour sportifs exigeants."
  },
  "whey10.jpg": {
    name: "Whey Protéine Coco",
    brand: "Bulk",
    description: "Whey goût coco, digestion facile, enrichie en acides aminés essentiels."
  },
  "whey11.jpg": {
    name: "Whey Protéine Chocolat Blanc",
    brand: "XNative",
    description: "Whey goût chocolat blanc, idéale pour varier les plaisirs tout en restant fit."
  },
  "whey12.jpg": {
    name: "Whey Protéine Fruits Rouges",
    brand: "Nutrend",
    description: "Whey goût fruits rouges, parfaite pour la récupération après l'effort."
  },
  "seche9.jpg": {
    name: "Protéine Sèche Vanille",
    brand: "Eiyolab",
    description: "Protéine sèche goût vanille, favorise la définition musculaire."
  },
  "seche10.jpg": {
    name: "Protéine Sèche Chocolat",
    brand: "Eric Favre",
    description: "Protéine sèche goût chocolat, faible en glucides, idéale en période de sèche."
  },
  "seche11.jpg": {
    name: "Protéine Sèche Fraise",
    brand: "QNT",
    description: "Protéine sèche goût fraise, aide à préserver la masse musculaire."
  },
  "seche12.jpg": {
    name: "Protéine Sèche Café",
    brand: "Scitec Nutrition",
    description: "Protéine sèche goût café, pour une sèche efficace et gourmande."
  },
  
};

  


const buildProducts = () => {
  return filenames.map((name, idx) => {
    let category = guessCategory(name);
    let details = productDetails[name] || {};
    let subType = (category === "machines" || category === "proteins") ? guessSubType(name) : null;
    let gender = category === "clothes" ? guessGender(name) : null;

    
    if (name === "solde.jpg" || name === "solde2.jpg") {
      category = "clothes";
      gender = "homme";
    }
    if (name === "solde1.jpg") {
      category = "proteins";
      subType = null;
      gender = null;
    }

    const price = (19.99 + (idx % 12) * 5).toFixed(2);
    const displayName = details.name || name.replace(/[-_]/g, " ").replace(/\.(jpg|png|jpeg)$/i, "");
    return {
      id: idx + 1,
      name: displayName,
      brand: details.brand || "",
      file: name,
      price: Number(price),
      category,
      subType,
      gender,
      imageUrl: `/images/products/${encodeURIComponent(name)}`,
      description: details.description || "Produit sport-zone.",
      rating: Math.floor(Math.random() * 3) + 3 
    };
  });
};

const Shop = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const cat = params.get("cat");
  const search = params.get("search")?.toLowerCase() || "";
  const [products, setProducts] = useState([]);
 const [useBackend, setUseBackend] = useState(true);
  const productParam = params.get("product"); 
 useEffect(() => {
    if (productParam && products.length > 0) {
      const prod = products.find(
        p => p.imageUrl && p.imageUrl.split('/').pop() === productParam
      );
      if (prod) setSelectedProduct(prod);
    }
  }, [productParam, products]);


  useEffect(() => {
    if (useBackend) {
      fetch("http://localhost:5000/api/products")
        .then(res => res.json())
        .then(data => setProducts(data))
        .catch(err => console.error(err));
    } else {
      setProducts(buildProducts());
    }
  }, [useBackend]);

  const [filter, setFilter] = useState("all");
  const [machineFilter, setMachineFilter] = useState("All");
  const [proteinFilter, setProteinFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 100]);
  const { addItem } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [ratings, setRatings] = useState({});

  const minPrice = useMemo(() => Math.min(...products.map(p => p.price)), [products]);
  const maxPrice = useMemo(() => Math.max(...products.map(p => p.price)), [products]);

  useEffect(() => {
    if (!cat || cat === "all") setFilter("all");
    else if (cat === "clothes") setFilter("clothes");
    else if (cat === "machines") setFilter("machines");
    else if (cat === "proteins") setFilter("proteins");
  }, [cat]);

  useEffect(() => {
    setGenderFilter("all");
    setMachineFilter("All");
    setProteinFilter("All");
    setPriceRange([minPrice, maxPrice]);
  }, [filter, minPrice, maxPrice]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const productFile = params.get("product");
    if (productFile) {
     const prod = products.find(p => p.imageUrl.endsWith(productFile));
      if (prod) setSelectedProduct(prod);
    }
   
  }, [location.search, products]);

  const filtered = products
    .filter(p =>
      search === "" ||
      p.name.toLowerCase().includes(search) ||
      (p.description && p.description.toLowerCase().includes(search))
    )
    .filter(p => filter === "all" || p.category === filter)
    .filter(p => {
      if (filter === "machines" && machineFilter !== "All") return p.subType === machineFilter;
      if (filter === "proteins" && proteinFilter !== "All") return p.subType === proteinFilter;
      if (filter === "clothes" && genderFilter !== "all") return p.gender === genderFilter;
      return true;
    })
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

  const handleOpenModal = (product) => setSelectedProduct(product);
  const handleCloseModal = () => setSelectedProduct(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user && selectedProduct) {
      fetch("http://localhost:5000/api/product-view", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, product_id: selectedProduct.id })
      });
    }
  }, [user, selectedProduct]);

  const [aiRecommendations, setAiRecommendations] = useState([]);

  useEffect(() => {
    if (user) {
      fetch(`http://localhost:5000/api/ai-recommendations/${user.id}`)
        .then(res => res.json())
        .then(data => setAiRecommendations(data))
        .catch(() => setAiRecommendations([]));
    }
  }, [user]);

  return (
    <>
      <Header1 />
      <Header2 />
      <Header />

      <Modal open={!!selectedProduct} onClose={handleCloseModal}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: 420, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, p: 4
        }}>
          {selectedProduct && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ margin: 0 }}>{selectedProduct.name}</h2>
                <CloseIcon style={{ cursor: "pointer" }} onClick={handleCloseModal} />
              </div>
              {selectedProduct.brand && (
                <div style={{ fontWeight: 500, color: "#555", marginBottom: 8 }}>{selectedProduct.brand}</div>
              )}
              <div style={{ display: "flex", gap: 8, margin: "16px 0" }}>
                <img src={selectedProduct.imageUrl} alt={selectedProduct.name} style={{ width: 120, height: 120, objectFit: "contain", borderRadius: 8, background: "#fafafa" }} />
              </div>
              <div style={{ color: "#d23f57", fontWeight: "bold", fontSize: "1.2em" }}>{selectedProduct.price} €</div>
              <div style={{ margin: "8px 0" }}>{selectedProduct.description}</div>
              <Rating
                value={ratings[selectedProduct.id] || selectedProduct.rating}
                onChange={(e, newValue) => {
                  setRatings(r => ({ ...r, [selectedProduct.id]: newValue }));
                }}
              />
              <button className="add-to-cart-btn" style={{ marginTop: 16, width: "100%" }} onClick={() => { addItem(selectedProduct); handleCloseModal(); }}>
                Buy Now
              </button>
            </>
          )}
        </Box>
      </Modal>

      <main className="shop-page">
        <div className="shop-wrapper">
          <div className="shop-top">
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
              Shop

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
            <nav className="shop-filters">
              <button className={filter === "all" ? "active" : ""} onClick={() => { setFilter("all"); setMachineFilter("All"); setProteinFilter("All"); }}>All</button>
              <button className={filter === "clothes" ? "active" : ""} onClick={() => { setFilter("clothes"); setMachineFilter("All"); setProteinFilter("All"); }}>Clothes</button>
              <button className={filter === "machines" ? "active" : ""} onClick={() => { setFilter("machines"); setMachineFilter("All"); setProteinFilter("All"); }}>Machines</button>
              <button className={filter === "proteins" ? "active" : ""} onClick={() => { setFilter("proteins"); setMachineFilter("All"); setProteinFilter("All"); }}>Proteins</button>
            </nav>
            {filter === "clothes" && (
              <FormControl size="small" sx={{ minWidth: 120, marginTop: 2 }}>
                <Select
                  value={genderFilter}
                  onChange={e => setGenderFilter(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="homme">Homme</MenuItem>
                  <MenuItem value="femme">Femme</MenuItem>
                </Select>
              </FormControl>
            )}
            {filter === "machines" && (
              <FormControl size="small" sx={{ minWidth: 140, marginTop: 2 }}>
                <Select
                  value={machineFilter}
                  onChange={e => setMachineFilter(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="All">All</MenuItem>
                  <MenuItem value="Haltère">Haltère</MenuItem>
                  <MenuItem value="Disque">Disque</MenuItem>
                  <MenuItem value="Banc">Banc</MenuItem>
                  <MenuItem value="Accessoire">Accessoire</MenuItem>
                </Select>
              </FormControl>
            )}
            {filter === "proteins" && (
              <FormControl size="small" sx={{ minWidth: 140, marginTop: 2 }}>
                <Select
                  value={proteinFilter}
                  onChange={e => setProteinFilter(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="All">All</MenuItem>
                  <MenuItem value="Sèche">Sèche</MenuItem>
                  <MenuItem value="Gain">Gain</MenuItem>
                </Select>
              </FormControl>
            )}
            <div style={{ marginTop: 18, maxWidth: 320 }}>
              <div style={{ fontWeight: 500, marginBottom: 4 }}>price</div>
              <Slider
                value={priceRange}
                min={minPrice}
                max={maxPrice}
                step={1}
                onChange={(_, value) => setPriceRange(value)}
                valueLabelDisplay="auto"
                sx={{ color: "#d23f57" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>{minPrice} €</span>
                <span>{maxPrice} €</span>
              </div>
            </div>
          </div>

          
          {aiRecommendations.length > 0 && (
            <section className="recommended-section" style={{ margin: "32px 0" }}>
              <h2 style={{
                fontSize: "2rem",
                fontWeight: 700,
                color: "#D23F57",
                marginBottom: 16,
                textAlign: "center"
              }}>
                Offres personnalisées pour vous
              </h2>
              <div className="shop-grid">
                {aiRecommendations.map(({ id }) => {
                  const product = products.find(p => p.id === id);
                  if (!product) return null;
                  return (
                    <article
                      className="product-card"
                      key={product.id}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleOpenModal(product)}
                    >
                 
                      <div className="product-media">
                        <img src={product.imageUrl} alt={product.name} />
                      </div>
                      <div className="product-body">
                        <h3 className="product-title">{product.name}</h3>
                        <div className="product-meta">
                          <span className="price">{product.price} €</span>
                          <span className="cat">{product.category}</span>
                        </div>
                        <div className="product-desc" style={{ fontSize: "0.95em", color: "#666", marginBottom: 8 }}>
                          {product.description}
                        </div>
                        <button
                          className="add-to-cart-btn"
                          onClick={e => { e.stopPropagation(); addItem(product); }}
                        >
                          Buy Now

                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          
          <section className="shop-grid">
            {filtered.length === 0 ? (
              <div>Aucun produit trouvé.</div>
            ) : (
              filtered.map(product => (
                <article
                  className="product-card"
                  key={product.id}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleOpenModal(product)}
                >
                  <div className="product-badge">-30%</div>
                  <div className="product-media">
                    <img src={product.imageUrl} alt={product.name} onError={(e) => { e.currentTarget.style.opacity = 0.3; }} />
                  </div>
                  <div className="product-body">
                    <h3 className="product-title">{product.name}</h3>
                    {product.brand && (
                      <div style={{ fontWeight: 500, color: "#555", marginBottom: 4 }}>{product.brand}</div>
                    )}
                    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "6px 0" }}>
                      <Rating
                        value={ratings[product.id] || product.rating}
                        size="small"
                        onChange={(e, newValue) => {
                          setRatings(r => ({ ...r, [product.id]: newValue }));
                        }}
                      />
                      <span style={{ fontSize: "0.9em", color: "#888" }}>
                        {(ratings[product.id] || product.rating)}.0
                      </span>
                    </div>
                    <div className="product-meta">
                      <span className="price">{product.price} €</span>
                      <span className="old-price">{(product.price * 1.3).toFixed(2)} €</span>
                      <span className="cat">{product.category}</span>
                    </div>
                    <div className="product-desc" style={{ fontSize: "0.95em", color: "#666", marginBottom: 8 }}>
                      {product.description}
                    </div>
                    <button
                      className="add-to-cart-btn"
                      onClick={e => { e.stopPropagation(); addItem(product); }}
                    >
                     Buy Now
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Shop;