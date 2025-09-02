import React from "react";
import { Box, Typography, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Divider, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Header1 from "../components/header/Header1";
import Header2 from "../components/header/Header2";
import Header3 from "../components/header/Header3";
import Footer from "../components/Footer/Fouter";

const menSizes = [
  { size: "S", chest: "86-94 cm", waist: "74-82 cm", hips: "88-96 cm" },
  { size: "M", chest: "94-102 cm", waist: "82-90 cm", hips: "96-104 cm" },
  { size: "L", chest: "102-110 cm", waist: "90-98 cm", hips: "104-112 cm" },
  { size: "XL", chest: "110-118 cm", waist: "98-106 cm", hips: "112-120 cm" },
];

const womenSizes = [
  { size: "S", chest: "80-88 cm", waist: "64-72 cm", hips: "88-96 cm" },
  { size: "M", chest: "88-96 cm", waist: "72-80 cm", hips: "96-104 cm" },
  { size: "L", chest: "96-104 cm", waist: "80-88 cm", hips: "104-112 cm" },
  { size: "XL", chest: "104-112 cm", waist: "88-96 cm", hips: "112-120 cm" },
];

const shoeSizes = [
  { eu: "39", uk: "6", us: "7", cm: "25" },
  { eu: "40", uk: "6.5", us: "7.5", cm: "25.5" },
  { eu: "41", uk: "7", us: "8", cm: "26" },
  { eu: "42", uk: "8", us: "9", cm: "27" },
  { eu: "43", uk: "9", us: "10", cm: "28" },
  { eu: "44", uk: "9.5", us: "10.5", cm: "28.5" },
];

function SizeGuide() {
  return (
    <>
      <Header1 />
      <Header2 />
      <Header3 />
      <Box sx={{
        maxWidth: 1100,
        mx: "auto",
        mt: 6,
        mb: 6,
        p: { xs: 2, md: 4 },
        bgcolor: "background.paper",
        borderRadius: 4,
        boxShadow: 4,
        color: theme => theme.palette.mode === "dark" ? "#fff" : "inherit",
      }}>
        <Typography variant="h3" gutterBottom fontWeight={700} textAlign="center" sx={{
          background: "linear-gradient(90deg,#d23f57,#ffd600)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          Size Guide
        </Typography>
        <Typography variant="h6" color="text.secondary" mb={4} textAlign="center"
          sx={{
            color: theme => theme.palette.mode === "dark" ? "#eee" : "text.secondary"
          }}>
          Find your perfect fit for all our sportswear and shoes.
        </Typography>

        <Divider sx={{ mb: 4 }} />

        
        <Typography variant="h5" gutterBottom sx={{ color: theme => theme.palette.mode === "dark" ? "#ffd600" : "inherit" }}>
          Men's Clothing
        </Typography>
        <TableContainer component={Paper} sx={{
          mb: 4,
          bgcolor: theme => theme.palette.mode === "dark" ? "#23242a" : "#fff"
        }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Size</TableCell>
                <TableCell>Chest</TableCell>
                <TableCell>Waist</TableCell>
                <TableCell>Hips</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {menSizes.map(row => (
                <TableRow key={row.size}>
                  <TableCell>{row.size}</TableCell>
                  <TableCell>{row.chest}</TableCell>
                  <TableCell>{row.waist}</TableCell>
                  <TableCell>{row.hips}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

     
        <Typography variant="h5" gutterBottom sx={{ color: theme => theme.palette.mode === "dark" ? "#ffd600" : "inherit" }}>
          Women's Clothing
        </Typography>
        <TableContainer component={Paper} sx={{
          mb: 4,
          bgcolor: theme => theme.palette.mode === "dark" ? "#23242a" : "#fff"
        }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Size</TableCell>
                <TableCell>Chest</TableCell>
                <TableCell>Waist</TableCell>
                <TableCell>Hips</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {womenSizes.map(row => (
                <TableRow key={row.size}>
                  <TableCell>{row.size}</TableCell>
                  <TableCell>{row.chest}</TableCell>
                  <TableCell>{row.waist}</TableCell>
                  <TableCell>{row.hips}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

      
        <Typography variant="h5" gutterBottom sx={{ color: theme => theme.palette.mode === "dark" ? "#ffd600" : "inherit" }}>
          Shoes Conversion
        </Typography>
        <TableContainer component={Paper} sx={{
          mb: 4,
          bgcolor: theme => theme.palette.mode === "dark" ? "#23242a" : "#fff"
        }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>EU</TableCell>
                <TableCell>UK</TableCell>
                <TableCell>US</TableCell>
                <TableCell>CM</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {shoeSizes.map(row => (
                <TableRow key={row.eu}>
                  <TableCell>{row.eu}</TableCell>
                  <TableCell>{row.uk}</TableCell>
                  <TableCell>{row.us}</TableCell>
                  <TableCell>{row.cm}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

       
        <Divider sx={{ mb: 4 }} />
        <Typography variant="h5" gutterBottom sx={{ color: theme => theme.palette.mode === "dark" ? "#ffd600" : "inherit" }}>
          How to Measure
        </Typography>
        <Grid container spacing={4} mb={4}>
          <Grid item xs={12} md={6}>
            <Typography>
              <strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.<br /><br />
              <strong>Waist:</strong> Measure around the narrowest part (typically where you bend side to side).<br /><br />
              <strong>Hips:</strong> Measure around the fullest part of your hips.<br /><br />
              <strong>Foot:</strong> Stand on a piece of paper, mark your longest toe and heel, then measure the distance.
            </Typography>
          </Grid>
          
          
        </Grid>

        
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ color: theme => theme.palette.mode === "dark" ? "#ffd600" : "inherit" }}>
              FAQ - Sizing
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              <strong>What if I'm between sizes?</strong><br />
              If you prefer a tighter fit, choose the smaller size. For a looser fit, choose the larger size.<br /><br />
              <strong>Are sizes standard across all brands?</strong><br />
              There may be slight differences. Always check the product description for brand-specific advice.<br /><br />
              <strong>Can I return an item if the size doesn't fit?</strong><br />
              Yes, returns are free within 30 days.
            </Typography>
          </AccordionDetails>
        </Accordion>
      </Box>
      <Footer />
    </>
  );
}

export default SizeGuide;