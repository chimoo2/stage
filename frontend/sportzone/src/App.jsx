import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header1 from "./components/header/Header1";
import Header2 from "./components/header/Header2";
import Header3 from "./components/header/Header3";
import Hero from "./components/hero/Hero";
import Main from "./components/main/Main";
import Brand from "./components/brand/Brand";
import CategorySection from "./components/CategorySection/CategorySection";
import Footer from "./components/Footer/Fouter";
import Shop from "./pages/Shop";
import CartPage from "./pages/CartPage";
import Recettes from "./pages/Recettes";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import { CartProvider } from "./context/CartContext";
import Admin from "./pages/Admin";
import AdditionalPages from "./pages/AdditionalPages";
import SizeGuide from "./pages/SizeGuide";
import { useEffect, useState } from "react";
import AssistantChatbot from "./components/assistant/AssistantChatbot"; 
function HomePage() {
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [products, setProducts] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    if (user) {
      fetch(`http://localhost:5000/api/ai-recommendations/${user.id}`)
        .then(res => res.json())
        .then(data => setAiRecommendations(data))
        .catch(() => setAiRecommendations([]));
    }
  }, [user]);

  const recommendedProduct = aiRecommendations.length > 0
    ? products.find(p => p.id === aiRecommendations[0].id)
    : null;

  return (
    <>
      <Header1 />
      <Header2 />
      <Header3 />
      <Hero recommendedProduct={recommendedProduct} />
      <Main />
      <Brand />
      <CategorySection />
      <Footer />
    </>
  );
}

function App() {
  const [theme, colorMode] = useMode();

  useEffect(() => {
    document.body.setAttribute("data-theme", theme.palette.mode);
  }, [theme.palette.mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <CartProvider>
          <Router>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/recettes" element={<Recettes />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/additional-pages" element={<AdditionalPages />} />
              <Route path="/size-guide" element={<SizeGuide />} />
            </Routes>
          </Router>
        </CartProvider>
        <Box bgcolor={theme.palette.bg.main}></Box>
        <AssistantChatbot /> 
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;