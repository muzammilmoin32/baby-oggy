import { Button } from "@mui/base";
import { PRESALE_BUY_LINK } from "../utils/constants";
import { makeStyles } from "../utils/theme";

const useStyles = makeStyles()(() => ({
  root: {
    padding: "0.6rem 3rem",
    fontSize: "1rem",
    border: "none",
    boxShadow: "2px 2px 6px #777",
    position: "relative",
    borderRadius: "2rem",
    background: "linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)",
    backgroundSize: "400% 400%",
    animation: "gradient 3s ease infinite",
    cursor: "pointer",
  },
}));

const BuyOnPresale = ({ style }) => {
  const { classes } = useStyles();
  return (
    <Button
      style={{ ...style }}
      className={classes.root}
      onClick={() => {
        console.log("clicked");
        window.open(PRESALE_BUY_LINK, "_blank");
      }}
    >
      BUY PRESALE
    </Button>
  );
};

export default BuyOnPresale;
