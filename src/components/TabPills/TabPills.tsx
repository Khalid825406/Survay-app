import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useAppTheme } from '@theme/ThemeProvider';

interface TabPillOption<T extends string> {
  value: T;
  label: string;
}

interface TabPillsProps<T extends string> {
  options: TabPillOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function TabPills<T extends string>({ options, value, onChange }: TabPillsProps<T>) {
  const { spacing } = useAppTheme();

  return (
    <View style={{ flexDirection: 'row', gap: spacing.sm }}>
      {options.map(option => (
        <Pill
          key={option.value}
          label={option.label}
          active={value === option.value}
          onPress={() => onChange(option.value)}
        />
      ))}
    </View>
  );
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function Pill({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const { colors, spacing, typography } = useAppTheme();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withTiming(0.95, { duration: 80 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 120 });
      }}
      style={[
        animatedStyle,
        {
          flexShrink: 0,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.xs,
          borderRadius: 999,
          backgroundColor: active ? colors.primary : colors.surfaceVariant,
        },
      ]}
    >
      <Text
        style={[typography.bodySm, { color: active ? colors.onPrimary : colors.textSecondary, fontWeight: '600' }]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}
