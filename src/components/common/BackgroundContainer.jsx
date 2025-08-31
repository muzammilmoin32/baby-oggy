import { Box } from "@mui/material";
import { makeStyles } from "../../utils/theme";

const useStyles = makeStyles()((theme, gradientUrl) => ({
  root: {
    width: "100%",
    height: "100%",
    background: `url(${gradientUrl}) no-repeat`,
    backgroundSize: "100% 100%",
    padding:"10px"
  },
}));

// eslint-disable-next-line react/prop-types
const BackgroundContainer = ({ gradientUrl, children }) => {
  const { classes } = useStyles(gradientUrl);

  return <Box className={classes.root}>{children}</Box>;
};

export default BackgroundContainer;
