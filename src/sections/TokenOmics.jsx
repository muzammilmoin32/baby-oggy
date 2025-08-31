import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import babyOggy from "../assets/babyoggy.png";
import binance from "../assets/binance.png";
import tokenOmics from "../assets/tokenOmics.png";
import tokenOmicsBg from "../assets/tokenOmicsBg.png";
import tokenOmicsFrame from "../assets/tokenOmicsBgFrame.png";
import { makeStyles } from "../utils/theme";
import coinsultLogo from "../assets/coinsult-logo.svg";

import { Box, Button, IconButton } from "@mui/material";
import {
  BUY_SALE_PERCENT,
  CONTRACT_AUDIT_LINK,
  MARKETING_PERCENT,
  PRESALE_BUY_LINK,
  TOKEN_ADDRESS,
  TOTAL_SUPPLY,
} from "../utils/constants";
import BuyOnPresale from "../components/BuyOnPresale";
const useStyles = makeStyles()((theme) => ({
  root: {
    backgroundSize: "15% , cover",
    minHeight: "100vh",
    width: "100%",
    padding: "10px",
    backgroundImage: `url(${tokenOmicsFrame}),url(${tokenOmicsBg})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "top right,center",
    display: "flex",
  },
  container: {
    display: "flex",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "100px",
    flexDirection: "column",
    gap: "2rem",
    fontFamily: `"Be Vietnam Pro", sans-serif`,
  },
  content: {
    // paddingBottom: "180px",
    width: "100%",
    maxWidth: "589px",
    borderRadius: "20px",
    padding: "18px 10px",
    paddingBottom: "50px",
    backgroundColor: "#ffffff",
    border: "3px solid #0047ff47",
    position: "relative",
  },

  babyOggy: {
    position: "absolute",
    left: "-41%",
    bottom: "-6%",

    [theme.breakpoints.down("md")]: {
      display: "none",
      bottom: "-50%",
    },
  },
  binance: {
    display: "flex",
    width: "100%",
    maxWidth: "140px",
    objectFit: "contain",
    [theme.breakpoints.down("md")]: {
      margin: "0 auto",
    },
  },
  info: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    width: "100%",
    wordBreak: "break-word",
    gap: "9px",
    marginTop: "10px",
    padding: "11px",
    "& p": {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "1.1rem",
      [theme.breakpoints.down("md")]: {
        fontSize: "0.95rem",
      },
    },
    "& h6": {
      fontWeight: "bold",
      fontSize: "1.1rem",
      [theme.breakpoints.down("md")]: {
        fontSize: "0.95rem",
      },

      "& span": {
        color: "#0047ff",
      },
    },
  },
  tabs: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    // padding: "10px",
    gap: "3px",
    transition: "all 0.9s",
  },
  tab: {
    width: "50%",
    padding: "10px",
    height: "77px",
    transition: "all 0.9s",
    borderRadius: "10px",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    cursor: "pointer",
    alignItems: "center",
    "& img": {
      width: "100%",
    },
  },
  actionArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  actionBtn: {
    width: "100%",
    display: "flex",
    cursor: "pointer",
    justifyContent: "space-evenly",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "4px",
  },
  title: {
    width: "26rem",
    [theme.breakpoints.down("md")]: {
      width: "16rem",
    },
  },
  tokenAddress: {
    padding: "0.4rem 1rem",
    borderRadius: "1rem",
    border: "1px solid #93CFFA",
    background: "rgba(200, 200, 200, 0.2)",
  },
  copiedToClipboard: {
    color: "black",
    position: "absolute",
    left: "50%",
    padding: "0.1rem 0.7rem",
    borderRadius: "4rem",
    transform: "translateX(-50%)",
    display: "inline-block",
    background: "lightgreen",
    textAlign: "center",
  },

  buyBtn: {
    background: "#F5841F",
    padding: ".5rem 3rem",
    margin: "24px auto",
    borderRadius: "1.5rem",
    color: "black",
    fontWeight: "900",
    fontSize: "1.2rem",
    display: "flex",
    justifyContent: "center",
    boxShadow: "1px 3px 0px #DDD",

    "&:hover": {
      background: "#F5841F",
    },
  },
}));
const TokenOmics = () => {
  const [copied, setCopied] = useState(false);

  const { classes } = useStyles();

  useEffect(() => {
    if (!copied) return;
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [copied]);

  return (
    <Box
      id="tokenomics"
      className={classes.root}
      bgGradientImage={tokenOmicsBg}
      bgImg={tokenOmicsFrame}
    >
      <Box className={classes.container}>
        <img src={tokenOmics} className={classes.title} alt="tokenOmics" />
        <Box className={classes.content}>
          <img src={binance} height={"80px"} className={classes.binance} />
          <Box className={classes.info}>
            <Typography variant="h6">
              Total Supply {TOTAL_SUPPLY} BabyOggy
            </Typography>

            <Typography variant="h6">
              Tax Buy/Sell <span>{BUY_SALE_PERCENT}</span> on DEX
            </Typography>

            <Typography variant="body2">
              <svg
                width="20"
                height="21"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 0.872559C15.3125 0.872559 19.6875 5.24756 19.6875 10.5601C19.6875 15.9116 15.3125 20.2476 10 20.2476C4.64844 20.2476 0.3125 15.9116 0.3125 10.5601C0.3125 5.24756 4.64844 0.872559 10 0.872559ZM10 2.74756C5.66406 2.74756 2.1875 6.26318 2.1875 10.5601C2.1875 14.896 5.66406 18.3726 10 18.3726C14.2969 18.3726 17.8125 14.896 17.8125 10.5601C17.8125 6.26318 14.2969 2.74756 10 2.74756ZM15.4688 7.86475C15.625 8.021 15.625 8.3335 15.4688 8.52881L8.71094 15.2085C8.51562 15.4038 8.24219 15.4038 8.04688 15.2085L4.49219 11.6147C4.33594 11.4585 4.33594 11.146 4.49219 10.9507L5.39062 10.0913C5.58594 9.896 5.85938 9.896 6.05469 10.0913L8.39844 12.4351L13.9062 6.96631C14.1016 6.771 14.4141 6.771 14.5703 6.96631L15.4688 7.86475Z"
                  fill="#0063F7"
                />
              </svg>
              {MARKETING_PERCENT} for Marketing
            </Typography>

            <Box>
              <IconButton
                disableRipple
                onClick={() => window.open(CONTRACT_AUDIT_LINK, "_blank")}
              >
                <img src={coinsultLogo} />
              </IconButton>
            </Box>

            <Typography variant="h6">
              Contract Address on Binace Smart Chain{" "}
            </Typography>
            <Typography
              variant="h6"
              textAlign={"center"}
              width={"100%"}
              className={classes.tokenAddress}
            >
              {TOKEN_ADDRESS}{" "}
            </Typography>
          </Box>
          <Box className={classes.actionArea}>
            <Typography
              sx={{
                mb: "11px",
                textDecoration: "underline",
                cursor: "pointer",
              }}
              textAlign={"center"}
              variant="body1"
              onClick={() => {
                navigator.clipboard.writeText(TOKEN_ADDRESS);
                setCopied(true);
              }}
            >
              Click to copy
            </Typography>
            {/* <Button
              className={classes.buyBtn}
              onClick={() => window.open(PRESALE_BUY_LINK, "_blank")}
              >
              BUY PRESALE
            </Button> */}
            <BuyOnPresale style={{ marginTop: "25px" }} />
            {copied && (
              <Typography
                variant="caption"
                className={classes.copiedToClipboard}
              >
                Address Copied to Clipboard
              </Typography>
            )}
          </Box>
          <img src={babyOggy} className={classes.babyOggy} />
        </Box>
      </Box>
    </Box>
  );
};

export default TokenOmics;
