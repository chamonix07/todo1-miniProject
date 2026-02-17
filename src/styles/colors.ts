// Color Palette based on Figma
export const colors = {
  // Product Colors
  purple: '#8D84FA',
  purpleDark: '#5E60CE',
  blue: '#4EA8DE',
  blueDark: '#1E6F9F',
  
  // Base Colors - Light Theme
  gray100: '#F2F2F2',
  gray200: '#D9D9D9',
  gray300: '#808080',
  gray400: '#333333',
  gray500: '#262626',
  gray600: '#1A1A1A',
  gray700: '#0D0D0D',
  
  // Danger
  danger: '#E25858',
  
  // Background Light
  bgLight: '#FFFFFF',
  bgLightSecondary: '#E5E5E5',
  
  // Background Dark  
  bgDark: '#1A1A1A',
  bgDarkSecondary: '#262626',
  
  // Text Light
  textLight: '#0D0D0D',
  textLightSecondary: '#808080',
  
  // Text Dark
  textDark: '#F2F2F2',
  textDarkSecondary: '#D9D9D9'
};

export const getThemeColors = (isDark: boolean) => ({
  background: isDark ? colors.bgDark : colors.bgLight,
  backgroundSecondary: isDark ? colors.bgDarkSecondary : colors.bgLightSecondary,
  text: isDark ? colors.textDark : colors.textLight,
  textSecondary: isDark ? colors.textDarkSecondary : colors.textLightSecondary,
  border: isDark ? colors.gray400 : colors.gray200,
  cardBg: isDark ? colors.gray500 : colors.gray100
});
