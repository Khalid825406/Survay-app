export const palette = {
  // Brand — premium indigo/violet with a warm coin-gold accent
  indigo50: '#EEF0FF',
  indigo100: '#D9DDFF',
  indigo300: '#8B8FF7',
  indigo500: '#5B5FEF',
  indigo600: '#4A4DDB',
  indigo700: '#3A3CB5',
  indigo900: '#232366',

  gold300: '#FFDE8C',
  gold500: '#FFB020',
  gold600: '#E89A0C',

  emerald500: '#22C55E',
  emerald600: '#16A34A',
  mint300: '#7CF5C4',
  ruby500: '#EF4444',
  ruby600: '#DC2626',
  amber500: '#F59E0B',

  neutral0: '#FFFFFF',
  neutral50: '#F7F8FC',
  neutral100: '#EEF0F6',
  neutral200: '#E2E5EF',
  neutral300: '#CBD0DE',
  neutral400: '#9CA3B8',
  neutral500: '#6B7280',
  neutral600: '#4B5163',
  neutral700: '#343A4C',
  neutral800: '#1F2333',
  neutral900: '#12131C',
  neutral950: '#0A0B12',
} as const;

export interface AppColors {
  primary: string;
  primaryContainer: string;
  onPrimary: string;
  onPrimaryContainer: string;
  secondary: string;
  secondaryContainer: string;
  onSecondary: string;
  onSecondaryContainer: string;
  success: string;
  error: string;
  warning: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  surfaceElevated: string;
  glassSurface: string;
  glassBorder: string;
  border: string;
  divider: string;
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  textInverse: string;
  overlay: string;
  shadow: string;
}

export const lightColors: AppColors = {
  primary: palette.indigo500,
  primaryContainer: palette.indigo50,
  onPrimary: palette.neutral0,
  onPrimaryContainer: palette.indigo900,

  secondary: palette.gold500,
  secondaryContainer: palette.gold300,
  onSecondary: palette.neutral900,
  onSecondaryContainer: palette.neutral900,

  success: palette.emerald500,
  error: palette.ruby500,
  warning: palette.amber500,

  background: palette.neutral50,
  surface: palette.neutral0,
  surfaceVariant: palette.neutral100,
  surfaceElevated: palette.neutral0,
  glassSurface: 'rgba(255,255,255,0.65)',
  glassBorder: 'rgba(255,255,255,0.35)',

  border: palette.neutral200,
  divider: palette.neutral200,

  textPrimary: palette.neutral900,
  textSecondary: palette.neutral600,
  textDisabled: palette.neutral400,
  textInverse: palette.neutral0,

  overlay: 'rgba(10,11,18,0.55)',
  shadow: 'rgba(18,19,28,0.12)',
};

export const darkColors: AppColors = {
  primary: palette.indigo300,
  primaryContainer: palette.indigo700,
  onPrimary: palette.neutral950,
  onPrimaryContainer: palette.indigo50,

  secondary: palette.gold500,
  secondaryContainer: palette.gold600,
  onSecondary: palette.neutral950,
  onSecondaryContainer: palette.gold300,

  success: palette.emerald600,
  error: palette.ruby600,
  warning: palette.amber500,

  background: palette.neutral950,
  surface: palette.neutral900,
  surfaceVariant: palette.neutral800,
  surfaceElevated: palette.neutral800,
  glassSurface: 'rgba(31,35,51,0.55)',
  glassBorder: 'rgba(255,255,255,0.08)',

  border: palette.neutral700,
  divider: palette.neutral700,

  textPrimary: palette.neutral50,
  textSecondary: palette.neutral400,
  textDisabled: palette.neutral600,
  textInverse: palette.neutral900,

  overlay: 'rgba(0,0,0,0.65)',
  shadow: 'rgba(0,0,0,0.4)',
};
