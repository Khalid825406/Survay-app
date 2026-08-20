import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { AppColors, darkColors, lightColors } from './colors';
import { AppGradients, darkGradients, lightGradients } from './gradients';
import { paperDarkTheme, paperLightTheme } from './paperTheme';
import { navigationDarkTheme, navigationLightTheme } from './navigationTheme';
import { spacing, radius, elevation } from './spacing';
import { typography } from './typography';
import { storage, StorageKeys } from '@storage/mmkv';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedScheme = 'light' | 'dark';

interface ThemeContextValue {
  mode: ThemeMode;
  scheme: ResolvedScheme;
  colors: AppColors;
  gradients: AppGradients;
  spacing: typeof spacing;
  radius: typeof radius;
  elevation: typeof elevation;
  typography: typeof typography;
  navigationTheme: typeof navigationLightTheme;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(
    () => (storage.getString(StorageKeys.themeMode) as ThemeMode) ?? 'system',
  );

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    storage.set(StorageKeys.themeMode, next);
  }, []);

  const scheme: ResolvedScheme = mode === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : mode;

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      scheme,
      colors: scheme === 'dark' ? darkColors : lightColors,
      gradients: scheme === 'dark' ? darkGradients : lightGradients,
      spacing,
      radius,
      elevation,
      typography,
      navigationTheme: scheme === 'dark' ? navigationDarkTheme : navigationLightTheme,
      setMode,
    }),
    [mode, scheme, setMode],
  );

  const paperTheme = scheme === 'dark' ? paperDarkTheme : paperLightTheme;

  return (
    <ThemeContext.Provider value={value}>
      <PaperProvider theme={paperTheme}>{children}</PaperProvider>
    </ThemeContext.Provider>
  );
}

export function useAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within a ThemeProvider');
  return ctx;
}
