import { Box, IconButton, Typography } from "@mui/material";
import footer from "../assets/footer.png";
import babyOggyLogo from "../assets/babyoggy-logo.svg";
import { makeStyles } from "../utils/theme";
import youtube from "../assets/youtube.png";
import telegram from "../assets/telegram.png";
import tiktok from "../assets/tiktok.png";
import twitter from "../assets/twitter.png";
import {
  CONTACT_EMAIL,
  SUPPORT_EMAIL,
  TELEGRAM_LINK,
  TWITTER_LINK,
} from "../utils/constants";

const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerMainImage: {
    width: "10%",

    [theme.breakpoints.down("md")]: {
      width: "19%",
    },
  },
  footerContainer: {
    padding: "10px",
    width: "100%",
    maxWidth: "1560px",
    // width: "80%",
    display: "flex",
    justifyContent: "space-between",
    [theme.breakpoints.down("md")]: {
      overflow: "hidden",
      flexDirection: "column",
      textAlign: "center !important",
      alignItems: "center",
      justifyContent: "center",
    },
  },
  babyOggyLogo: {
    width: "100%",
    maxWidth: "400px",
    [theme.breakpoints.down("md")]: {
      margin: "17px 0px",
      position: "relative",
      left: "47px",
    },
  },
  textCenter: {
    width: "100%",

    textAlign: "left",
    [theme.breakpoints.down("md")]: {
      textAlign: "center",
    },
  },
}));

const Footer = () => {
  const { classes } = useStyles();

  return (
    <Box className={classes.root} id="contact">
      <img src={footer} className={classes.footerMainImage} />

      <Box className={classes.footerContainer}>
        <img src={babyOggyLogo} className={classes.babyOggyLogo} />
        <Box>
          <Box>
            <IconButton onClick={() => {}} disableRipple>
              <img src={youtube} />
            </IconButton>
            <IconButton
              disableRipple
              onClick={() => window.open(TELEGRAM_LINK, "_blank")}
            >
              <img src={telegram} />
            </IconButton>
            <IconButton onClick={() => {}} disableRipple>
              <img src={tiktok} />
            </IconButton>
            <IconButton
              disableRipple
              onClick={() => window.open(TWITTER_LINK, "_blank")}
            >
              <img src={twitter} />
            </IconButton>
          </Box>
          <Typography variant="h5" fontWeight={"bold"} mb={3}>
            Office Mail:
          </Typography>
          <Typography variant="h6" mb={1}>
            {CONTACT_EMAIL}
          </Typography>
          <Typography variant="h6">{SUPPORT_EMAIL}</Typography>
        </Box>
      </Box>
      <Typography sx={{ pb: 2 }}>
        {new Date().getFullYear()} BabyOggyInu
      </Typography>
    </Box>
  );
};

export default Footer;
