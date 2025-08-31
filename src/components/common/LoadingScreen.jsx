import React, { useState, useEffect } from "react";
import CircularProgress from "@mui/material/CircularProgress";

import { makeStyles } from "../../utils/theme";
import babyOggyHead from "../../assets/babyoggyhead.png";

const useStyles = makeStyles()(() => ({
  loadingScreen: {
    display: "flex",
    gap: "16px",
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    animation: "gradientBg 0.5s linear infinite",
    background: "linear-gradient(-45deg, #e73c7e8a, #23a6d5, #23d5ab63)",
  },
  logo: {
    animation: "bounce 0.3s ease-out infinite alternate", // Use the "bounce" animation
  },
  progressBar: {
    width: "200px",
    height: "10px",
    border: "1px solid #000",
    borderRadius: "10px",
    position: "relative",
    overflow: "hidden",
  },
  progress: {
    transition: "all 2s ease-in-out",
    width: "0px",
    animation: "gradient 0.1s linear infinite",
    background: "linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)",
    position: "absolute",
    inset: "0px",
  },
  babyOggyHead: {
    width: "200px",
  },
}));

function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 10);
  }, []);
  const { classes } = useStyles();

  return (
    <div className={classes.loadingScreen}>
      <img
        className={`${classes.babyOggyHead} ${classes.logo}`}
        src={babyOggyHead}
        alt="Navbar Logo"
      />
      <div className={classes.progressBar}>
        <div
          className={classes.progress}
          style={{ width: !loading ? "100%" : "0%" }}
        />
      </div>
    </div>
  );
}

export default LoadingScreen;
