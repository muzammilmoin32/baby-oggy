import { makeStyles } from "../utils/theme";
import aveai from "../assets/aveai.svg";
import bscscan from "../assets/bscscan.svg";
import coingecko from "../assets/coingecko.svg";
import dextools from "../assets/dextools.svg";
import dexview from "../assets/dexview.svg";
import pinksale from "../assets/pinksale.svg";
import coinmarketcap from "../assets/coinmarketcap.svg";
import { Box } from "@mui/material";
import babyOggy from "../assets/babyoggy.png";
import babyoggyHead from "../assets/babyoggyhead.png";

const useStyles = makeStyles()((theme) => ({
  root: {},

  card: {
    cursor: "pointer",
    width: "120px",
    height: "120px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "white",
    padding: "10px",
    borderRadius: "12px",
    border: `1px solid #93CFFA`,
    transition: "filter 0.2s ease-in-out",

    "&:hover": {
      filter: "drop-shadow(0px 8px 16px rgba(0,0,0, 0.2))",
    },
  },

  column1: {
    display: "flex",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    gap: "2rem",
    marginBottom: "2rem",
    [theme.breakpoints.down("md")]: {
      justifyContent: "center",
    },
  },
  upperColElements: {
    alignSelf: "flex-end",
  },
  column2: {
    marginLeft: "-15rem",
    gap: "2rem",
    display: "flex",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    [theme.breakpoints.down("md")]: {
      justifyContent: "center",
      marginLeft: "0",
    },
  },
  babyOggy: {
    "@media screen and (max-width: 1920px)": {
      transform: "scale(0.7)",
    },

    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },
}));

// eslint-disable-next-line react/prop-types
const PartnerCard = ({ logo, className, url }) => {
  const { classes, cx } = useStyles();

  return (
    <Box
      className={cx(classes.card, className)}
      onClick={() => {
        if (!url) return;

        window.open(url, "_blank");
      }}
    >
      <img src={logo} />
    </Box>
  );
};

const PartnersGrid = () => {
  const { classes } = useStyles();

  return (
    <Box margin={"auto"}>
      <Box className={classes.column1}>
        <PartnerCard logo={aveai} className={classes.upperColElements} />
        <PartnerCard logo={dextools} className={classes.upperColElements} />
        <PartnerCard
          logo={bscscan}
          className={classes.upperColElements}
          url={
            "https://bscscan.com/token/0x92d1879f51d86ca91c3b8f02d7b82ec3ae54b685"
          }
        />
        <img src={babyoggyHead} className={classes.babyOggy} />
      </Box>
      <Box className={classes.column2}>
        <img src={babyOggy} className={classes.babyOggy} />
        <PartnerCard logo={pinksale} url={"https://www.pinksale.finance/"} />
        <PartnerCard logo={coingecko} />
        <PartnerCard logo={coinmarketcap} />
        <PartnerCard logo={dexview} url={"https://www.dexview.com/"} />
      </Box>
    </Box>
  );
};

export default PartnersGrid;
