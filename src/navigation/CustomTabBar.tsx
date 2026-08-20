import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useAppTheme } from '@theme/ThemeProvider';
import { MainTabParamList } from './types';

const iconByRoute: Record<keyof MainTabParamList, string> = {
  Home: 'home-variant',
  Surveys: 'clipboard-text',
  Wallet: 'wallet',
  Profile: 'account-circle',
};

function TabItem({
  focused,
  label,
  iconName,
  onPress,
}: {
  focused: boolean;
  label: string;
  iconName: string;
  onPress: () => void;
}) {
  const { colors, radius, typography } = useAppTheme();
  const progress = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(focused ? 1 : 0, { damping: 16, stiffness: 180 });
  }, [focused, progress]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.85 + progress.value * 0.15 }],
  }));

  return (
    <Pressable onPress={onPress} style={styles.item} hitSlop={8}>
      <Animated.View
        style={[
          styles.pill,
          pillStyle,
          { backgroundColor: colors.primaryContainer, borderRadius: radius.pill },
        ]}
      />
      <Icon
        name={focused ? iconName : `${iconName}-outline`}
        size={22}
        color={focused ? colors.primary : colors.textDisabled}
        style={styles.icon}
      />
      {focused ? (
        <Text
          style={[typography.caption, { color: colors.primary, fontWeight: '700', marginLeft: 6 }]}
          numberOfLines={1}
        >
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors, radius, elevation, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          bottom: Math.max(insets.bottom, spacing.sm),
          marginHorizontal: spacing.lg,
        },
      ]}
      pointerEvents="box-none"
    >
      <View
        style={[
          styles.bar,
          elevation.floating,
          {
            backgroundColor: colors.surface,
            borderRadius: radius.xl,
            borderColor: colors.border,
            shadowColor: colors.shadow,
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = (options.title ?? route.name) as string;
          const focused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TabItem
              key={route.key}
              focused={focused}
              label={label}
              iconName={iconByRoute[route.name as keyof MainTabParamList]}
              onPress={onPress}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: 64,
    borderWidth: 1,
    paddingHorizontal: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    minWidth: 48,
  },
  pill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  icon: {
    zIndex: 1,
  },
});
