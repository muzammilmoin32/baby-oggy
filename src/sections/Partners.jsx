import BackgroundContainer from "../components/common/BackgroundContainer";
import bgGradient from "../assets/partners-bg-gradient.jpg";
import { makeStyles } from "../utils/theme";
import partnersHead from "../assets/partners-heading.svg";
import { Box } from "@mui/material";
import PartnersGrid from "../components/PartnersGrid";
import babyOggyBg from "../assets/babyOggyBg.png";

const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    height: "100vh",
    display: "flex",
    gap: "2rem",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    justifyContent: "center",

    "@media screen and (max-width: 1920px)": {
      justifyContent: "flex-start",
      paddingTop: "2rem",
      paddingBottom: "2rem",
    },

    [theme.breakpoints.down("md")]: {
      paddingTop: "2rem",
      paddingBottom: "2rem",
      height: "100%",
      justifyContent: "flex-start",
    },
  },

  babyOggyBg: {
    position: "absolute",
    top: 0,
    right: 0,
  },

  partnersHead: {
    [theme.breakpoints.down("md")]: {
      marginTop: "5rem",
    },
  },
  heading: {
    width: "26rem",
    [theme.breakpoints.down("md")]: {
      width: "16rem",
    },
  },
}));

const Partners = () => {
  const { classes } = useStyles();

  return (
    <BackgroundContainer gradientUrl={bgGradient}>
      <Box className={classes.root} id="partners">
        <img src={babyOggyBg} className={classes.babyOggyBg} />
        <img
          src={partnersHead}
          alt="Partners Heading"
          className={`${classes.partnersHead} ${classes.heading}`}
        />
        <PartnersGrid />
      </Box>
    </BackgroundContainer>
  );
};

export default Partners;
