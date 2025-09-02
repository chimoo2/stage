import React from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Card,
  CardContent,
  Avatar,
  Link,
  Button,
  Divider,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import StarIcon from "@mui/icons-material/Star";
import GroupIcon from "@mui/icons-material/Group";
import StoreIcon from "@mui/icons-material/Store";
import EmailIcon from "@mui/icons-material/Email";
import Header1 from "../components/header/Header1";
import Header2 from "../components/header/Header2";
import Header3 from "../components/header/Header3";
import Footer from "../components/Footer/Fouter";

function AdditionalPages() {
  return (
    <>
      <Header1 />
      <Header2 />
      <Header3 />
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          mt: 6,
          mb: 6,
          p: { xs: 2, md: 4 },
          bgcolor: "background.paper",
          borderRadius: 4,
          boxShadow: 4,
          color: (theme) => (theme.palette.mode === "dark" ? "#fff" : "inherit"),
        }}
      >
        <Typography
          variant="h3"
          gutterBottom
          fontWeight={700}
          textAlign="center"
          sx={{
            background: "linear-gradient(90deg,#d23f57,#ffd600)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Welcome to Sport-Zone
        </Typography>
        <Typography
          variant="h6"
          mb={4}
          textAlign="center"
          sx={{
            color: (theme) =>
              theme.palette.mode === "dark" ? "#eee" : "text.secondary",
          }}
        >
          We’re passionate about sports and here to help you find the right gear,
          advice, and support for your goals.
        </Typography>

        <Divider sx={{ mb: 4 }} />

       
        <Card
          sx={{
            mb: 4,
            bgcolor: (theme) =>
              theme.palette.mode === "dark" ? "#23242a" : "#f7f7fa",
          }}
        >
          <CardContent>
            <Typography
              variant="h5"
              gutterBottom
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#ffd600" : "inherit",
              }}
            >
              Our Story
            </Typography>
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#fff" : "inherit",
              }}
            >
              Sport-Zone started in 2025 with a simple idea: to make quality
              sports equipment accessible to everyone. Whether you’re just
              starting out or training every day, we’re here to guide you and
              provide the tools you need to perform your best.
            </Typography>
          </CardContent>
        </Card>

       
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            color: (theme) =>
              theme.palette.mode === "dark" ? "#ffd600" : "inherit",
          }}
        >
          Meet Our Team
        </Typography>
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                bgcolor: (theme) =>
                  theme.palette.mode === "dark" ? "#23242a" : "#fff",
              }}
            >
              <CardContent sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{ width: 70, height: 70, mx: "auto", mb: 1 }}
                  src="/images/team1.jpg"
                />
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "dark" ? "#ffd600" : "inherit",
                  }}
                >
                  Amine
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "dark" ? "#fff" : "text.secondary",
                  }}
                >
                  Personal Coach
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                bgcolor: (theme) =>
                  theme.palette.mode === "dark" ? "#23242a" : "#fff",
              }}
            >
              <CardContent sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{ width: 70, height: 70, mx: "auto", mb: 1 }}
                  src="/images/team2.jpg"
                />
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "dark" ? "#ffd600" : "inherit",
                  }}
                >
                  Mouna
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "dark" ? "#fff" : "text.secondary",
                  }}
                >
                  Customer Care Specialist
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                bgcolor: (theme) =>
                  theme.palette.mode === "dark" ? "#23242a" : "#fff",
              }}
            >
              <CardContent sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{ width: 70, height: 70, mx: "auto", mb: 1 }}
                  src="/images/team3.jpg"
                />
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "dark" ? "#ffd600" : "inherit",
                  }}
                >
                  Mohamed
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "dark" ? "#fff" : "text.secondary",
                  }}
                >
                  Logistics Coordinator
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 4 }} />

        
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <StarIcon sx={{ mr: 1, color: "#ffd600" }} />
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#ffd600" : "inherit",
              }}
            >
              Rewards Program
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#fff" : "inherit",
              }}
            >
              Collect points every time you shop. Redeem them for discounts,
              gifts, and access to exclusive events.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <LocalShippingIcon sx={{ mr: 1, color: "#ffd600" }} />
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#ffd600" : "inherit",
              }}
            >
              Shipping & Returns
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#fff" : "inherit",
              }}
            >
              Free shipping on orders over €50. Need to send something back? No
              problem—returns are free within 30 days. Check our{" "}
              <Link href="#" sx={{ color: "#ffd600" }}>
                policy
              </Link>{" "}
              for more details.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <GroupIcon sx={{ mr: 1, color: "#ffd600" }} />
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#ffd600" : "inherit",
              }}
            >
              FAQ
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#fff" : "inherit",
              }}
            >
              <strong>Which payment methods do you accept?</strong>
              <br />
              Visa, MasterCard, PayPal, Apple Pay.
              <br />
              <br />
              <strong>How do I track my order?</strong>
              <br />
              You’ll receive an email with a tracking link once your package has
              shipped.
              <br />
              <br />
              <strong>How can I contact you?</strong>
              <br />
              Reach us by email or phone—our details are below.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <StoreIcon sx={{ mr: 1, color: "#ffd600" }} />
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#ffd600" : "inherit",
              }}
            >
              Our Partners
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#fff" : "inherit",
              }}
            >
              We’re proud to work with leading brands like Nike, Adidas, and
              Reebok, as well as local sports clubs.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#ffd600" : "inherit",
              }}
            >
              Size Guide
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#fff" : "inherit",
              }}
            >
              <strong>Clothing:</strong> See our{" "}
              <Link href="/size-guide" sx={{ color: "#ffd600" }}>
                size chart
              </Link>{" "}
              to find your fit.
              <br />
              <strong>Shoes:</strong> Measure your foot and match with our
              conversion table.
              <br />
              <strong>Equipment:</strong> Need advice? Contact our experts and
              we’ll help you choose.
            </Typography>
          </AccordionDetails>
        </Accordion>

        
        <Box mt={4} textAlign="center">
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              color: (theme) =>
                theme.palette.mode === "dark" ? "#ffd600" : "inherit",
            }}
          >
            Contact Us
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<EmailIcon />}
            href="mailto:sporthichri@gmail.com"
            sx={{ mb: 2 }}
          >
            sporthichri@gmail.com
          </Button>
          <Typography
            sx={{
              color: (theme) =>
                theme.palette.mode === "dark" ? "#fff" : "inherit",
            }}
          >
            Or give us a call at <strong>+216 55 82 32 57</strong>
          </Typography>
        </Box>
      </Box>
      <Footer />
    </>
  );
}

export default AdditionalPages;
