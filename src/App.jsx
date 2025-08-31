App.js;

import React, { useState, useEffect } from "react";
import { CssBaseline } from "@mui/material";
import NavigationBar from "./components/NavigationBar";
import Footer from "./sections/Footer";
import Partners from "./sections/Partners";
import Roadmap from "./sections/Roadmap";
import Story from "./sections/Story";
import TokenOmics from "./sections/TokenOmics";
import LoadingScreen from "./components/common/LoadingScreen";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <>
      <CssBaseline />
      {loading ? (
        <LoadingScreen />
      ) : (
        <>
          <NavigationBar />
          <Story />
          <TokenOmics />
          <Roadmap />
          <Partners />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
