import { ExpandMore } from "@mui/icons-material";
import {
  Badge,
  Container,
  IconButton,
  InputBase,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { styled } from "@mui/material/styles";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: "#f5f5f5",
  marginLeft: 0,
  width: "100%",
  display: "flex",
  alignItems: "center",
  padding: "0 12px",
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  marginLeft: 36,
  width: "100%",
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -6,
    top: 6,
    border: `2px solid ${theme.palette.background.paper}`,
    padding: "0 6px",
    fontWeight: "bold",
    fontSize: "1rem",
  },
}));

const options = ["All", "Clothes", "Machines", "Proteins"];
const optionRoutes = {
  All: "/shop",
  Clothes: "/shop?cat=clothes",
  Machines: "/shop?cat=machines",
  Proteins: "/shop?cat=proteins",
};

const Header2 = () => {
  const theme = useTheme();
  const { totalQuantity } = useCart();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const open = Boolean(anchorEl);

  const [userMenu, setUserMenu] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleClickListItem = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    setAnchorEl(null);
    const route = optionRoutes[options[index]];
    if (route) navigate(route);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchTerm.trim() !== "") {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <Container sx={{ my: 3, display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ ml: 8 }}>
        <img
          src="/images/banner12.jpg"
          alt="Logo"
          style={{ width: 48, height: 48, objectFit: "contain" }}
        />
        <Typography
          variant="h5"
          sx={{
            color: theme.palette.text.primary,
            fontWeight: 900,
            letterSpacing: 1,
            fontSize: { xs: "1.2rem", sm: "1.7rem" },
            lineHeight: 1,
            fontFamily: "'Montserrat', 'Roboto', sans-serif",
            ml: 1,
            textShadow: "0 1px 0 #fff, 0 2px 4px rgba(0,0,0,0.08)"
          }}
        >
          sport-<span style={{ color: "#d23f57" }}>zone</span>
        </Typography>
      </Stack>

      <Search sx={{ display: "flex", borderRadius: "22px", justifyContent: "space-between", ml: 8 }}>
        <SearchIconWrapper>
          <SearchIcon />
        </SearchIconWrapper>
        <StyledInputBase
          placeholder="Search…"
          inputProps={{ "aria-label": "search" }}
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          onKeyDown={handleSearch}
        />

        <div>
          <List
            component="nav"
            aria-label="categories"
            sx={{
              bgcolor: theme.palette.myColor?.main || "#fff",
              borderBottomRightRadius: 22,
              borderTopRightRadius: 22,
              p: "0",
            }}
          >
            <ListItem
              id="lock-button"
              aria-haspopup="listbox"
              aria-controls="lock-menu"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClickListItem}
            >
              <ListItemText
                sx={{
                  width: 93,
                  textAlign: "center",
                  "&:hover": { cursor: "pointer" },
                  color: theme.palette.text.primary,
                }}
                secondary={options[selectedIndex]}
              />
              <ExpandMore sx={{ fontSize: "16px", color: theme.palette.text.primary }} />
            </ListItem>
          </List>
          <Menu
            id="lock-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{
              "aria-labelledby": "lock-button",
              role: "listbox",
            }}
          >
            {options.map((option, index) => (
              <MenuItem
                sx={{ fontSize: "13px" }}
                key={option}
                selected={index === selectedIndex}
                onClick={(event) => handleMenuItemClick(event, index)}
              >
                {option}
              </MenuItem>
            ))}
          </Menu>
        </div>
      </Search>

      {/* Icônes à droite */}
      <Stack direction={"row"} alignItems={"center"} spacing={2} sx={{ ml: "auto" }}>
        <IconButton aria-label="cart" onClick={() => navigate("/cart")}>
          <StyledBadge badgeContent={totalQuantity} color="primary">
            <ShoppingCartIcon sx={{ color: theme.palette.text.primary }} />
          </StyledBadge>
        </IconButton>
        
        {user && user.email && (
          <Typography sx={{ fontWeight: 600, color: theme.palette.text.primary, fontSize: "1rem" }}>
            {user.email}
          </Typography>
        )}
        <IconButton onClick={e => setUserMenu(e.currentTarget)}>
          <Person2OutlinedIcon sx={{ color: theme.palette.text.primary }} />
        </IconButton>
        <Menu
          anchorEl={userMenu}
          open={Boolean(userMenu)}
          onClose={() => setUserMenu(null)}
        >
          <MenuItem onClick={() => { setUserMenu(null); navigate("/signin"); }}> Sign in</MenuItem>
          <MenuItem onClick={() => { setUserMenu(null); navigate("/signup"); }}> Sign up</MenuItem>
        </Menu>
      </Stack>
    </Container>
  );
};

export default Header2;