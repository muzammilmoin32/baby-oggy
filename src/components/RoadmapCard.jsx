import { Box, Typography } from "@mui/material";
import { makeStyles } from "../utils/theme";
import binanceChain from "../assets/binance-smart-chain.svg";
import phase1 from "../assets/phase1.png";
import phase2 from "../assets/phase2.png";
import phase3 from "../assets/phase3.png";
import babyOggy from "../assets/babyoggy.png";

const useStyles = makeStyles()((theme) => ({
  root: {
    display: "flex",
    // height: "90%",
    flexDirection: "column",
    width: "100%",
    maxWidth: "764px",
    // maxWidth: "45%",
    margin: "0 auto",
    background: "white",
    padding: "1rem 6rem",
    border: `1px solid #93CFFA`,
    borderRadius: "50px",
    position: "relative",
    boxShadow:
      "10.363451957702637px -10.363451957702637px 44.90829086303711px 0px #4966FF38, -10.363451957702637px 10.363451957702637px 37.999324798583984px 0px #82FFE34A",

    "@media screen and (max-width: 1920px)": {
      // transform: "scale(0.7) translateY(-11rem)",
    },

    [theme.breakpoints.down("md")]: {
      marginTop: "2rem",
      marginBottom: "4rem",
      // maxWidth: "95%",
      padding: "2rem 2rem",
    },
  },
  binanceIconContainer: {
    marginBottom: "2rem",
    alignSelf: "flex-end",
  },

  phaseContainer: {
    marginBottom: "2rem",
    display: "flex",
    gap: "2rem",
    justifyContent: "space-between",
    [theme.breakpoints.down(596)]: {
      flexDirection: "column",
    },
  },

  phaseHeadContainer: {
    alignSelf: "center",
    width: "100%",
  },

  card: {
    background: `linear-gradient(141.63deg, #93CFFA 3.96%, #FE5409 107.11%)`,
    borderRadius: "24px",
    padding: "1px",
    width: "100%",
  },

  cardInner: {
    width: "100%",
    // maxWidth: "300px",
    padding: "16px 24px",
    borderRadius: "24px",
    background: "white",
  },

  babyOggy: {
    position: "absolute",
    left: "-25%",
    bottom: "-6%",

    [theme.breakpoints.down("md")]: {
      display: "none",
      bottom: "-50%",
    },
  },
}));

// eslint-disable-next-line react/prop-types
const CardGradient = ({ children }) => {
  const { classes } = useStyles();

  return (
    <Box className={classes.card}>
      <Box className={classes.cardInner}>{children}</Box>
    </Box>
  );
};

const RoadmapCard = () => {
  const { classes } = useStyles();

  const phase1Data = [
    "Website Development",
    "Smart Contract Deployment",
    "Growing Socials",
    "Contract Audit",
    "Presale on Pinksale",
  ];

  const phase2Data = [
    "Post Launch Marketing",
    "Pancakeswap Listing",
    "CMC & CG Listing",
    "2000 Holders",
    "Burn Event",
    "More Marketing",
    "CEX Listing",
    "Listing on BabyDogeSwap",
  ];

  const phase3Data = [
    "5000 Holders",
    "Tier 1 CEX listing",
    "Partnerships",
    "Growing Team",
    "Marketing",
    "More CEX Listing",
  ];

  return (
    <Box className={classes.root}>
      <Box className={classes.binanceIconContainer}>
        <img src={binanceChain} />
      </Box>
      <Box className={classes.phaseContainer}>
        <Box className={classes.phaseHeadContainer}>
          <img src={phase1} />
        </Box>
        <CardGradient>
          {phase1Data.map((data, key) => (
            <Typography key={key} variant="body1" fontWeight={600} mb={1}>
              {data}
            </Typography>
          ))}
        </CardGradient>
      </Box>
      <Box className={classes.phaseContainer}>
        <Box className={classes.phaseHeadContainer}>
          <img src={phase2} />
        </Box>

        <CardGradient>
          {phase2Data.map((data, key) => (
            <Typography key={key} variant="body1" fontWeight={600} mb={1}>
              {data}
            </Typography>
          ))}
        </CardGradient>
      </Box>
      <Box className={classes.phaseContainer}>
        <Box className={classes.phaseHeadContainer}>
          <img src={phase3} />
        </Box>

        <CardGradient>
          {phase3Data.map((data, key) => (
            <Typography key={key} variant="body1" fontWeight={600} mb={1}>
              {data}
            </Typography>
          ))}
        </CardGradient>
      </Box>

      <img src={babyOggy} className={classes.babyOggy} />
    </Box>
  );
};

export default RoadmapCard;
