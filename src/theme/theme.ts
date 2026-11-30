import { createTheme } from '@mui/material/styles';

import { DEFAULT_PALETTE_ID, getPalette } from './palettes';

const defaultPalette = getPalette(DEFAULT_PALETTE_ID);

export const theme = createTheme({
  palette: {
    primary: { main: defaultPalette.main },
    secondary: { main: defaultPalette.accent },
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
  },
});
