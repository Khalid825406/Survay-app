import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useAppTheme } from '@theme/ThemeProvider';

export type CardVariant = 'elevated' | 'outlined' | 'glass';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
}

export function Card({ children, variant = 'elevated', style, padded = true }: CardProps) {
  const { colors, radius, spacing, elevation } = useAppTheme();

  const variantStyle: StyleProp<ViewStyle> =
    variant === 'glass'
      ? {
          backgroundColor: colors.glassSurface,
          borderWidth: 1,
          borderColor: colors.glassBorder,
        }
      : variant === 'outlined'
        ? { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }
        : {
            backgroundColor: colors.surface,
            shadowColor: colors.shadow,
            ...elevation.card,
          };

  return (
    <View
      style={[
        styles.base,
        { borderRadius: radius.lg, padding: padded ? spacing.md : 0 },
        variantStyle,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
