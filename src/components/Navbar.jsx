import { Box, Typography } from "@mui/material";
import babyOggyHead from "../assets/babyoggyhead.png";
import { makeStyles } from "../utils/theme";
import { TELEGRAM_LINK, TWITTER_LINK } from "../utils/constants";
import BuyOnPresale from "./BuyOnPresale";

const useStyles = makeStyles()(() => ({
  root: {
    height: "60px",
    position: "fixed",
    width: "80%",
    left: "50%",
    background: "white",
    filter: "drop-shadow(0px 24px 70px rgba(0,0,0, 0.2))",
    transform: "translateX(-50%)",
    zIndex: 1,
    borderBottomLeftRadius: "12rem",
    borderBottomRightRadius: "12rem",
  },
  mainContainer: {
    height: "100%",
    zIndex: 1,
    width: "100%",
    position: "relative",
  },
  logoContainer: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "white",
    display: "flex",
    alignItems: "center",
    position: "absolute",
    padding: "10px",
    left: "50%",
    transform: "translate(-50%)",
  },

  navbarLogo: {
    width: "100%",
  },
  navContainer: {
    height: "100%",
    display: "flex",
    justifyContent: "space-around",
  },
  navLeft: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    gap: "3rem",
  },
  navRight: {
    height: "100%",
    alignItems: "center",
    display: "flex",
    gap: "3rem",
  },

  navLink: {
    textDecoration: "none",
    color: "black",
  },
}));

const Navbar = () => {
  const { classes } = useStyles();

  return (
    <Box className={classes.root}>
      <Box className={classes.mainContainer}>
        <Box className={classes.logoContainer}>
          <img
            src={babyOggyHead}
            alt="Navbar Logo"
            className={classes.navbarLogo}
          />
        </Box>
        <Box className={classes.navContainer}>
          <Box className={classes.navLeft}>
            <Typography
              className={classes.navLink}
              component="a"
              href="#tokenomics"
              variant="h5"
              fontWeight={"600"}
              sx={{ cursor: "pointer" }}
            >
              Tokenomics
            </Typography>
            <Typography
              component="a"
              className={classes.navLink}
              variant="h5"
              href="#partners"
              fontWeight={"600"}
              sx={{ cursor: "pointer" }}
            >
              Partners
            </Typography>

            {/* <Typography
              component="a"
              className={classes.navLink}
              variant="h5"
              href="#contact"
              fontWeight={"600"}
              sx={{ cursor: "pointer" }}
            >
              Contact Us
            </Typography> */}
            <BuyOnPresale />
          </Box>
          <Box className={classes.navRight}>
            <Typography
              component="a"
              href="/babyoggy_whitepaper.pdf"
              target="_blank"
              className={classes.navLink}
              variant="h5"
              fontWeight={"600"}
              sx={{ cursor: "pointer" }}
            >
              Whitepaper
            </Typography>
            <Typography
              className={classes.navLink}
              component="a"
              href={TWITTER_LINK}
              target="_blank"
              variant="h5"
              fontWeight={"600"}
              sx={{ cursor: "pointer" }}
            >
              Twitter / X
            </Typography>

            <Typography
              component="a"
              className={classes.navLink}
              variant="h5"
              href={TELEGRAM_LINK}
              target="_blank"
              fontWeight={"600"}
              sx={{ cursor: "pointer" }}
            >
              Telegram
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Navbar;
