import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAppTheme } from '@theme/ThemeProvider';

interface LoaderProps {
  fullScreen?: boolean;
  size?: 'small' | 'large';
}

export function Loader({ fullScreen = false, size = 'large' }: LoaderProps) {
  const { colors } = useAppTheme();

  if (!fullScreen) {
    return <ActivityIndicator color={colors.primary} size={size} />;
  }

  return (
    <View style={[styles.overlay, { backgroundColor: colors.background }]}>
      <ActivityIndicator color={colors.primary} size={size} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
