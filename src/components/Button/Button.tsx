import React from 'react';
import { ActivityIndicator, GestureResponderEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useAppTheme } from '@theme/ThemeProvider';
import { GradientView } from '@components/GradientView';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  testID,
}: ButtonProps) {
  const { colors, gradients, radius, spacing, typography } = useAppTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isDisabled = disabled || loading;

  const heightBySize: Record<ButtonSize, number> = { sm: 36, md: 48, lg: 56 };
  const paddingHBySize: Record<ButtonSize, number> = { sm: spacing.sm, md: spacing.md, lg: spacing.lg };

  const variantStyles = {
    // Primary renders on a gradient (see below), which trends dark in both
    // themes by design — fixed white text (not colors.onPrimary, which is
    // tuned for the *flat* primary color and goes near-black in dark mode,
    // making text unreadable against a dark gradient) keeps contrast solid
    // in both light and dark mode.
    primary: { backgroundColor: colors.primary, borderColor: colors.primary, textColor: '#FFFFFF' },
    secondary: {
      backgroundColor: colors.secondary,
      borderColor: colors.secondary,
      textColor: colors.onSecondary,
    },
    outline: { backgroundColor: 'transparent', borderColor: colors.primary, textColor: colors.primary },
    ghost: { backgroundColor: 'transparent', borderColor: 'transparent', textColor: colors.primary },
  }[variant];

  const surfaceStyle = {
    height: heightBySize[size],
    paddingHorizontal: paddingHBySize[size],
    borderRadius: radius.md,
    borderColor: variantStyles.borderColor,
    borderWidth: variant === 'outline' ? 1.5 : 0,
  };

  const content = loading ? (
    <ActivityIndicator color={variantStyles.textColor} size="small" />
  ) : (
    <View style={styles.content}>
      {leftIcon}
      <Text style={[typography.button, { color: variantStyles.textColor }]} numberOfLines={1}>
        {label}
      </Text>
      {rightIcon}
    </View>
  );

  return (
    <AnimatedPressable
      testID={testID}
      disabled={isDisabled}
      onPressIn={() => {
        scale.value = withTiming(0.96, { duration: 80 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 120 });
      }}
      onPress={onPress}
      style={[
        animatedStyle,
        {
          opacity: isDisabled ? 0.5 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        variant === 'primary' && !isDisabled ? styles.primaryShadow : undefined,
      ]}
    >
      {variant === 'primary' ? (
        <GradientView colors={gradients.button} angle={100} style={[styles.base, surfaceStyle]}>
          {content}
        </GradientView>
      ) : (
        <View style={[styles.base, surfaceStyle, { backgroundColor: variantStyles.backgroundColor }]}>
          {content}
        </View>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  primaryShadow: {
    shadowColor: '#3A3CB5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
});
