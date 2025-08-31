import { createTheme } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { createMakeStyles } from "tss-react";

export const theme = createTheme({});

export const { makeStyles } = createMakeStyles({
  useTheme,
});
