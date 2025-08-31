import { Box, useMediaQuery } from "@mui/material";
import StoryCard from "../components/StoryCard";
import { makeStyles, theme } from "../utils/theme";
import bgGradient from "../assets/story-bg-gradient.jpg";
import BuyOnPresale from "../components/BuyOnPresale";

const useStyles = makeStyles()((theme) => ({
  root: {
    display: "flex",
    minHeight: "100vh",
    flexDirection: "column",
    justifyContent: "center",
    width: "100%",
    background: `url(${bgGradient})`,
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
    alignItems: "center",
    padding: "4%",
    paddingTop: "10vh",
    [theme.breakpoints.down("md")]: {
      padding: "10px",
      justifyContent: "flex-start",
      height: "100%",
    },
  },
}));

const Story = () => {
  const { classes } = useStyles();
  const isMobile = useMediaQuery(theme.breakpoints.down(1404));

  return (
    <Box className={classes.root}>
      <StoryCard />
    </Box>
  );
};

export default Story;
