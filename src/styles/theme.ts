import { colors } from './colors';

export const theme = {
  light: {
    background: '#FFFFFF',
    backgroundSecondary: '#E5E5E5',
    text: colors.gray700,
    textSecondary: colors.gray300,
    border: colors.gray200,
    cardBg: colors.gray100,
    inputBg: colors.gray100,
    inputBorder: colors.gray700,
  },
  dark: {
    background: colors.gray600,
    backgroundSecondary: colors.gray700,
    text: colors.gray100,
    textSecondary: colors.gray200,
    border: colors.gray400,
    cardBg: colors.gray500,
    inputBg: colors.gray500,
    inputBorder: colors.gray700,
  },
  fonts: {
    family: "'Inter', sans-serif",
    sizes: {
      small: '12px',
      medium: '14px',
      large: '16px'
    },
    weights: {
      regular: 400,
      bold: 700
    }
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px'
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px'
  }
};
