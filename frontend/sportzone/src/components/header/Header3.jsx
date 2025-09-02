import {
  Box,
  Container,
  Drawer,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  Button,
} from "@mui/material";
import { useState } from "react";
import WindowIcon from "@mui/icons-material/Window";
import KeyboardArrowRightOutlinedIcon from "@mui/icons-material/KeyboardArrowRightOutlined";
import {
  Close,
  Menu as MenuIcon,
  RestaurantMenu,
  Checkroom,
  FitnessCenter,
  LocalDrink,
} from "@mui/icons-material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { Link, useNavigate } from "react-router-dom";

const Header3 = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const theme = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isDesktop = useMediaQuery("(min-width:1200px)");
  const navigate = useNavigate();

  
  const linkColor = theme.palette.mode === "light" ? "#333" : "#fff";

  return (
    <Container
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        mt: 5,
        gap: 4,
      }}
    >
    
      <Box>
        <Button
          onClick={handleClick}
          sx={{
            width: 222,
            bgcolor: theme.palette.myColor.main,
            color: theme.palette.text.secondary,
          }}
        >
          <WindowIcon />
          <Typography sx={{ textTransform: "capitalize", mx: 1 }}>
            Catégories
          </Typography>
          <Box flexGrow={1} />
          <KeyboardArrowRightOutlinedIcon />
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          sx={{
            ".MuiPaper-root": {
              width: 220,
              bgcolor: theme.palette.myColor.main,
            },
          }}
        >
          <MenuItem
            onClick={() => {
              handleClose();
              navigate("/shop?cat=clothes");
            }}
          >
            <Checkroom fontSize="small" />
            <Typography ml={1}>Clothes</Typography>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              navigate("/shop?cat=machines");
            }}
          >
            <FitnessCenter fontSize="small" />
            <Typography ml={1}>Machines</Typography>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              navigate("/shop?cat=proteins");
            }}
          >
            <LocalDrink fontSize="small" />
            <Typography ml={1}>Proteins</Typography>
          </MenuItem>
        </Menu>
      </Box>

      
      {isDesktop && (
        <Stack gap={4} direction="row" alignItems="center" ml={4}>
          <Button
            component={Link}
            to="/"
            sx={{ color: linkColor, textTransform: "none" }}
          >
            Home
          </Button>
          <Button
            component={Link}
            to="/shop"
            sx={{ color: linkColor, textTransform: "none" }}
          >
            Shop
          </Button>
          <Button
            component={Link}
            to="/recettes"
            sx={{ color: linkColor, textTransform: "none", display: "flex", alignItems: "center" }}
          >
            <RestaurantMenu sx={{ mr: 1 }} fontSize="small" />
            Recipes 
          </Button>
          <Button
            component={Link}
            to="/additional-pages"
            sx={{ color: linkColor, textTransform: "none" }}
          >
            additional pages
          
          </Button>
        </Stack>
      )}

      
      {!isDesktop && (
        <IconButton onClick={() => setDrawerOpen(true)}>
          <MenuIcon />
        </IconButton>
      )}

      <Drawer anchor="top" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 300, mx: "auto", mt: 4, pt: 5, position: "relative" }}>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              ":hover": { color: "red", rotate: "180deg", transition: "0.3s" },
            }}
          >
            <Close />
          </IconButton>

          <Stack spacing={2} mt={4} pl={2}>
            <Button
              fullWidth
              sx={{ justifyContent: "flex-start" }}
              component={Link}
              to="/"
              onClick={() => setDrawerOpen(false)}
            >
              Home
            </Button>
            <Button
              fullWidth
              sx={{ justifyContent: "flex-start" }}
              component={Link}
              to="/shop"
              onClick={() => setDrawerOpen(false)}
            >
              Shop
            </Button>
            <Button
              fullWidth
              sx={{ justifyContent: "flex-start" }}
              component={Link}
              to="/recettes"
              onClick={() => setDrawerOpen(false)}
              startIcon={<RestaurantMenu />}
            >
              Recipes 
            </Button>
            <Button
              fullWidth
              sx={{ justifyContent: "flex-start" }}
              component={Link}
              to="/pages"
              onClick={() => setDrawerOpen(false)}
            >
              Additional Pages
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </Container>
  );
};

export default Header3;