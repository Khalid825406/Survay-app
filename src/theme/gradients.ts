import { palette } from './colors';

export interface AppGradients {
  hero: [string, string, ...string[]];
  wallet: [string, string, ...string[]];
  gold: [string, string, ...string[]];
  success: [string, string, ...string[]];
  /** CTA buttons — deliberately brand-consistent across light/dark (never
   * fades toward near-black like `hero` does in dark mode) so fixed white
   * button text always has reliable contrast. See Button.tsx. */
  button: [string, string, ...string[]];
}

export const lightGradients: AppGradients = {
  hero: [palette.indigo500, palette.indigo700],
  wallet: [palette.indigo600, palette.indigo900],
  gold: [palette.gold300, palette.gold500],
  success: [palette.emerald500, palette.emerald600],
  button: [palette.indigo500, palette.indigo700],
};

export const darkGradients: AppGradients = {
  hero: [palette.indigo700, palette.neutral950],
  wallet: [palette.indigo900, palette.neutral950],
  gold: [palette.gold600, palette.gold500],
  success: [palette.emerald600, palette.neutral900],
  button: [palette.indigo300, palette.indigo600],
};
