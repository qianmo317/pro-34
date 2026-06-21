import { createTheme, SimplePaletteColorOptions } from '@mui/material/styles';
import { colors, statusColors } from './colors';
import { typography } from './typography';
import { components } from './components';

declare module '@mui/material/styles' {
  interface Palette {
    gold: typeof colors.gold;
    dark: typeof colors.dark;
    vacant: SimplePaletteColorOptions;
    occupied: SimplePaletteColorOptions;
    reserved: SimplePaletteColorOptions;
    maintenance: SimplePaletteColorOptions;
    cleaning: SimplePaletteColorOptions;
  }
  interface PaletteOptions {
    gold?: typeof colors.gold;
    dark?: typeof colors.dark;
    vacant?: SimplePaletteColorOptions;
    occupied?: SimplePaletteColorOptions;
    reserved?: SimplePaletteColorOptions;
    maintenance?: SimplePaletteColorOptions;
    cleaning?: SimplePaletteColorOptions;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    gold: true;
    'gold-outlined': true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    vacant: true;
    occupied: true;
    reserved: true;
    maintenance: true;
    cleaning: true;
  }
}

const paletteColor = (main: string, contrastText: string) => ({
  main,
  light: main,
  dark: main,
  contrastText,
});

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: colors.gold[500],
      light: colors.gold[300],
      dark: colors.gold[700],
      contrastText: colors.dark[900],
    },
    secondary: {
      main: colors.gold[400],
      light: colors.gold[200],
      dark: colors.gold[600],
    },
    background: {
      default: colors.dark[900],
      paper: colors.dark[800],
    },
    text: {
      primary: colors.ivory,
      secondary: colors.champagne,
      disabled: colors.dark[300],
    },
    error: {
      main: '#F87171',
    },
    warning: {
      main: colors.gold[400],
    },
    success: {
      main: '#4ADE80',
    },
    info: {
      main: '#7DD3FC',
    },
    vacant: paletteColor(statusColors.vacant, '#4ADE80'),
    occupied: paletteColor(statusColors.occupied, '#F87171'),
    reserved: paletteColor(statusColors.reserved, colors.gold[300]),
    maintenance: paletteColor(statusColors.maintenance, colors.dark[100]),
    cleaning: paletteColor(statusColors.cleaning, '#7DD3FC'),
    gold: colors.gold,
    dark: colors.dark,
  },
  typography,
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.3)',
    '0 2px 6px rgba(0,0,0,0.35)',
    '0 3px 9px rgba(0,0,0,0.4)',
    '0 4px 12px rgba(0,0,0,0.45)',
    '0 5px 15px rgba(0,0,0,0.5)',
    '0 6px 18px rgba(0,0,0,0.5)',
    '0 7px 21px rgba(0,0,0,0.55)',
    '0 8px 24px rgba(0,0,0,0.55)',
    '0 9px 27px rgba(0,0,0,0.6)',
    '0 10px 30px rgba(0,0,0,0.6)',
    '0 11px 33px rgba(0,0,0,0.65)',
    '0 12px 36px rgba(0,0,0,0.65)',
    '0 13px 39px rgba(0,0,0,0.7)',
    '0 14px 42px rgba(0,0,0,0.7)',
    '0 15px 45px rgba(0,0,0,0.7)',
    '0 16px 48px rgba(0,0,0,0.75)',
    '0 17px 51px rgba(0,0,0,0.75)',
    '0 18px 54px rgba(0,0,0,0.8)',
    '0 19px 57px rgba(0,0,0,0.8)',
    '0 20px 60px rgba(0,0,0,0.8)',
    '0 21px 63px rgba(0,0,0,0.85)',
    '0 22px 66px rgba(0,0,0,0.85)',
    '0 23px 69px rgba(0,0,0,0.9)',
    '0 24px 72px rgba(0,0,0,0.9)',
  ] as any,
});

theme.components = components(theme) as any;

export default theme;
