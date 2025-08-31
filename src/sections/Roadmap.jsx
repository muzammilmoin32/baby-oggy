import { Box } from "@mui/material";
import { makeStyles } from "../utils/theme";
import BackgroundContainer from "../components/common/BackgroundContainer";
import bgGradient from "../assets/roadmap-bg-gradient.jpg";
import roadmapHead from "../assets/roadmapHeading.svg";
import RoadmapCard from "../components/RoadmapCard";
import feederBg from "../assets/tokenOmicsBgFrame.png";

const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    padding: "4rem 0px",
    height: "100%",
    display: "flex",
    gap: "2rem",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    justifyContent: "center",

    "@media screen and (max-width: 1920px)": {
      paddingTop: "2rem",
      height: "100%",
      paddingBottom: "2rem",
      justifyContent: "flex-start",
    },
    [theme.breakpoints.down("md")]: {
      paddingTop: "2rem",
      height: "100%",
      justifyContent: "flex-start",
    },
  },

  roadMapHead: {
    "@media screen and (max-width: 1920px)": {
      marginTop: "12rem",
    },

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
  feederBg: {
    width: "15%",
    position: "absolute",
    right: "0",
    top: "0",
  },
}));

const Roadmap = () => {
  const { classes } = useStyles();

  return (
    <BackgroundContainer gradientUrl={bgGradient}>
      <Box className={classes.root}>
        <img src={feederBg} className={classes.feederBg} />
        <img
          src={roadmapHead}
          alt="Roadmap Heading"
          className={`${classes.roadmapHead} ${classes.heading}`}
        />
        <RoadmapCard />
      </Box>
    </BackgroundContainer>
  );
};

export default Roadmap;
