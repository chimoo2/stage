import {
  Box,
  Button,
  Container,
  Link,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./slider.css";
import IconSection from "./IconSection";
import { Link as RouterLink } from "react-router-dom";

const slide = [
  { text: "MEN", link: "./images/banner-15.jpg", file: "solde.jpg" },
  { text: "WOMEN", link: "./images/banner-25.jpg", file: "femme1 (2).jpg" },
];

const Hero = ({ recommendedProduct }) => {
  const theme = useTheme();

  return (
    <Container>
      <Box
        sx={{
          pt: 2,
          mt: 2.5,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          height: { md: "500px" },
        }}
      >
        {/* Slider à gauche */}
        <Box sx={{ flex: 2, position: "relative", overflow: "hidden" }}>
          <Swiper
            loop={true}
            pagination={{ dynamicBullets: true }}
            modules={[Pagination]}
            className="mySwiper"
          >
            {/* Slide IA personnalisé */}
            {recommendedProduct && (
              <SwiperSlide key={recommendedProduct.file} className="parent-slider">
                <img
                  src={recommendedProduct.imageUrl}
                  alt={recommendedProduct.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    left: "10%",
                    top: "30%",
                    zIndex: 1,
                    textAlign: "left",
                    px: 3,
                    py: 2,
                    borderRadius: 2,
                    background: "rgba(0,0,0,0.55)",
                  }}
                >
                  <Typography variant="h5" sx={{ color: "#FFD600", fontWeight: 700 }}>
                    Special Offer
                  </Typography>
                  <Typography variant="h3" sx={{ color: "#fff", fontWeight: 700, my: 1 }}>
                    {recommendedProduct.name}
                  </Typography>
                  <Stack direction="row" alignItems="center" mt={1}>
                    <Typography color="#FFD600" mr={1} variant="h4" fontWeight={700}>
                      RECOMMANDÉ POUR VOUS
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: "#fff", fontWeight: 400, my: 1 }}>
                    {recommendedProduct.description}
                  </Typography>
                  <Button
                    component={RouterLink}
                    to={`/shop?product=${recommendedProduct.file}`}
                    sx={{
                      px: 5,
                      py: 1,
                      mt: 2,
                      backgroundColor: "#FFD600",
                      color: "#222",
                      fontWeight: 700,
                      borderRadius: "1px",
                      "&:hover": { bgcolor: "#FF1744", color: "#fff" },
                    }}
                    variant="contained"
                  >
                    SHOP NOW
                  </Button>
                </Box>
              </SwiperSlide>
            )}

            
            {slide.map((item, idx) => (
              <SwiperSlide key={item.link} className="parent-slider">
                <img
                  src={item.link}
                  alt={item.text}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    left: "10%",
                    top: "30%",
                    zIndex: 1,
                    textAlign: "left",
                    px: 3,
                    py: 2,
                    borderRadius: 2,
                    background: "rgba(0,0,0,0.55)",
                  }}
                >
                  <Typography variant="h5" sx={{ color: "#FFD600", fontWeight: 700 }}>
                    LIFESTYLE COLLECTION
                  </Typography>
                  <Typography variant="h3" sx={{ color: "#fff", fontWeight: 700, my: 1 }}>
                    {item.text}
                  </Typography>
                  <Stack direction="row" alignItems="center" mt={1}>
                    <Typography color="#FFD600" mr={1} variant="h4" fontWeight={700}>
                      SALE UP TO
                    </Typography>
                    <Typography color="#FF1744" variant="h4" fontWeight={700}>
                      30% OFF
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: "#fff", fontWeight: 400, my: 1 }}>
                    Get Free Shipping on orders over $99.00
                  </Typography>
                  <Button
                    component={RouterLink}
                    to={`/shop?product=${item.file}`}
                    sx={{
                      px: 5,
                      py: 1,
                      mt: 2,
                      backgroundColor: "#FFD600",
                      color: "#222",
                      fontWeight: 700,
                      borderRadius: "1px",
                      "&:hover": { bgcolor: "#FF1744", color: "#fff" },
                    }}
                    variant="contained"
                  >
                    SHOP NOW
                  </Button>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>

        <Box
          sx={{
            flex: 1,
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            gap: 2,
          }}
        >
          
          <Box
            sx={{
              position: "relative",
              height: "50%",
              overflow: "hidden",
              borderRadius: "4px",
            }}
          >
            <img
              src="./images/banner-17.jpg"
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <Stack
              sx={{
                position: "absolute",
                top: "50%",
                left: 30,
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.55)",
                borderRadius: 2,
                p: 2,
                zIndex: 1,
              }}
            >
              <Typography variant="caption" sx={{ color: "#FFD600", fontSize: "18px", fontWeight: 700 }}>
                NEW ARRIVALS
              </Typography>
              <Typography variant="h6" sx={{ color: "#fff", mt: 1, fontWeight: 700 }}>
                SUMMER SALE 20% OFF
              </Typography>
              <Link
                component={RouterLink}
                to="/shop?product=solde2.jpg"
                underline="none"
                sx={{
                  mt: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  color: "#FFD600",
                  fontWeight: 700,
                  transition: "0.2s",
                  "&:hover": { color: "#FF1744" },
                }}
              >
                shop now
                <ArrowForwardIcon sx={{ fontSize: "13px" }} />
              </Link>
            </Stack>
          </Box>

          
          <Box
            sx={{
              position: "relative",
              height: "50%",
              overflow: "hidden",
              borderRadius: "4px",
            }}
          >
            <img
              src="./images/banner-16.jpg"
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <Stack
              sx={{
                position: "absolute",
                top: "50%",
                left: 30,
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.55)",
                borderRadius: 2,
                p: 2,
                zIndex: 1,
              }}
            >
              <Typography variant="caption" sx={{ color: "#FFD600", fontSize: "18px", fontWeight: 700 }}>
                PROTEIN 
              </Typography>
              <Typography variant="h6" sx={{ color: "#fff", mt: 1, fontWeight: 700 }}>
                PACK SALE
              </Typography>
              <Link
                component={RouterLink}
                to="/shop?product=solde1.jpg"
                underline="none"
                sx={{
                  mt: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  color: "#FFD600",
                  fontWeight: 700,
                  transition: "0.2s",
                  "&:hover": { color: "#FF1744" },
                }}
              >
                shop now
                <ArrowForwardIcon sx={{ fontSize: "13px" }} />
              </Link>
            </Stack>
          </Box>
        </Box>
      </Box>

      <IconSection />
    </Container>
  );
};

export default Hero;