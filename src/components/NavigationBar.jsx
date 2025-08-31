import { Box, useMediaQuery } from "@mui/material";
import React from "react";
import { theme } from "../utils/theme";
import BurgerMenu from "./BurgerMenu";
import Navbar from "./Navbar";

const NavigationBar = () => {
  const isMobile = useMediaQuery(theme.breakpoints.down(1404));

  return (
    <Box>
      {isMobile && <BurgerMenu />}
      {!isMobile && <Navbar />}
    </Box>
  );
};

export default NavigationBar;
