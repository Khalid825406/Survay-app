import { Platform } from 'react-native';

const fontFamily = Platform.select({
  android: 'sans-serif',
  ios: 'System',
  default: 'System',
});

const fontFamilyMedium = Platform.select({
  android: 'sans-serif-medium',
  ios: 'System',
  default: 'System',
});

export const typography = {
  displayLg: { fontFamily: fontFamilyMedium, fontSize: 32, lineHeight: 40, fontWeight: '700' as const },
  displaySm: { fontFamily: fontFamilyMedium, fontSize: 26, lineHeight: 34, fontWeight: '700' as const },
  headline: { fontFamily: fontFamilyMedium, fontSize: 22, lineHeight: 28, fontWeight: '700' as const },
  title: { fontFamily: fontFamilyMedium, fontSize: 18, lineHeight: 24, fontWeight: '600' as const },
  subtitle: { fontFamily: fontFamilyMedium, fontSize: 16, lineHeight: 22, fontWeight: '600' as const },
  body: { fontFamily, fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodySm: { fontFamily, fontSize: 13, lineHeight: 18, fontWeight: '400' as const },
  caption: { fontFamily, fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
  button: { fontFamily: fontFamilyMedium, fontSize: 15, lineHeight: 20, fontWeight: '600' as const },
  overline: { fontFamily: fontFamilyMedium, fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1 },
} as const;

export type TypographyVariant = keyof typeof typography;
