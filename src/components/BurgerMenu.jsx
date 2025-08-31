import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import babyOggyHead from "../assets/babyoggyhead.png";
import { Box, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { TELEGRAM_LINK, TWITTER_LINK } from "../utils/constants";
import BuyOnPresale from "./BuyOnPresale";

const BurgerMenu = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (isOpen) => {
    setOpen(isOpen);
  };

  const openLink = (url) => {
    if (url.indexOf("#") !== -1) {
      window.location.href = url;
    } else {
      window.open(url, "_blank");
    }

    toggleDrawer(false);
  };

  const list = (
    <div style={{ width: 250 }}>
      <List>
        <ListItem sx={{ justifyContent: "flex-end" }}>
          <IconButton onClick={() => toggleDrawer(false)}>
            <CloseIcon />
          </IconButton>
        </ListItem>
        <ListItem
          sx={{
            textAlign: "center",
            "& li": {
              "& div": {
                "& span": { fontWeight: "bold" },
              },
            },
          }}
          onClick={() => openLink("#tokenomics")}
        >
          <ListItemText primary="Tokenomics" />
        </ListItem>
        <ListItem
          sx={{ textAlign: "center", fontWeight: "bold" }}
          onClick={() => openLink("#partners")}
        >
          <ListItemText primary="Partners" />
        </ListItem>
        <ListItem
          sx={{ textAlign: "center", fontWeight: "bold" }}
          onClick={() => openLink("/babyoggy_whitepaper.pdf")}
        >
          <ListItemText primary="Whitepaper" />
        </ListItem>
        <ListItem
          sx={{ textAlign: "center", fontWeight: "bold" }}
          onClick={() => openLink("#contact")}
        >
          <ListItemText primary="Contact Us" />
        </ListItem>
        <ListItem
          sx={{ textAlign: "center", fontWeight: "bold" }}
          onClick={() => openLink(TWITTER_LINK)}
        >
          <ListItemText primary="Twitter / X" />
        </ListItem>
        <ListItem
          sx={{ textAlign: "center", fontWeight: "bold" }}
          onClick={() => openLink(TELEGRAM_LINK)}
        >
          <ListItemText primary="Telegram" />
        </ListItem>
      </List>
    </div>
  );

  return (
    <div>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "7px",
          position: "fixed",
          zIndex: "8",
          width: "100%",
        }}
      >
        <img
          src={babyOggyHead}
          style={{
            cursor: "pointer",
            width: "61px",
          }}
          onClick={() => window.open("https://babyoggy.io/", "_blank")}
          alt="Navbar Logo"
        />
        <BuyOnPresale  />
        <IconButton
          onClick={() => toggleDrawer(true)}
          edge="start"
          color="inherit"
          aria-label="menu"
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => toggleDrawer(false)}
        style={{ zIndex: 10 }}
      >
        {list}
      </Drawer>
    </div>
  );
};

export default BurgerMenu;
