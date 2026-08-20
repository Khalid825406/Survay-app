import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useAppTheme } from '@theme/ThemeProvider';

export type ToastType = 'success' | 'error' | 'info';

interface ToastOptions {
  message: string;
  type?: ToastType;
  durationMs?: number;
}

interface ToastContextValue {
  show: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const iconByType: Record<ToastType, string> = {
  success: 'check-circle',
  error: 'close-circle',
  info: 'information',
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [current, setCurrent] = useState<ToastOptions | null>(null);
  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  const show = useCallback((options: ToastOptions) => {
    setCurrent(options);
  }, []);

  useEffect(() => {
    if (!current) return;
    translateY.value = withSpring(0, { damping: 16 });
    opacity.value = withTiming(1, { duration: 150 });

    const dismissAnimationMs = 200;

    const hideTimeout = setTimeout(() => {
      translateY.value = withTiming(-100, { duration: dismissAnimationMs });
      opacity.value = withTiming(0, { duration: dismissAnimationMs });
    }, current.durationMs ?? 2800);

    // Clearing `current` (React state) must happen on the JS thread, not
    // inside a Reanimated worklet callback — calling setState synchronously
    // from the UI runtime throws "Tried to synchronously call a Remote
    // Function". A plain setTimeout sidesteps that entirely.
    const clearTimeoutId = setTimeout(
      () => setCurrent(null),
      (current.durationMs ?? 2800) + dismissAnimationMs,
    );

    return () => {
      clearTimeout(hideTimeout);
      clearTimeout(clearTimeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const typeColor = current
    ? { success: colors.success, error: colors.error, info: colors.primary }[current.type ?? 'info']
    : colors.primary;

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {current ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.container,
            animatedStyle,
            {
              top: insets.top + spacing.xs,
              borderRadius: radius.md,
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.border,
              shadowColor: colors.shadow,
            },
          ]}
        >
          <Icon name={iconByType[current.type ?? 'info']} size={20} color={typeColor} />
          <Text style={[typography.bodySm, { color: colors.textPrimary, flex: 1 }]} numberOfLines={2}>
            {current.message}
          </Text>
        </Animated.View>
      ) : null}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    elevation: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    zIndex: 999,
  },
});
