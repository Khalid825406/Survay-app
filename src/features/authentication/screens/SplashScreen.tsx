import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, withSequence } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { GradientView } from '@components/GradientView';

export function SplashScreen() {
  const { gradients, radius, typography, spacing } = useAppTheme();
  const scale = useSharedValue(0.85);
  const opacity = useSharedValue(0);
  const badgeScale = useSharedValue(0.6);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
    scale.value = withSequence(withTiming(1.05, { duration: 350 }), withTiming(1, { duration: 150 }));
    badgeScale.value = withSequence(withTiming(1.15, { duration: 400 }), withTiming(1, { duration: 200 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
  }));

  return (
    <GradientView colors={gradients.hero} angle={135} style={styles.container}>
      <View style={[styles.decorCircleLg, { backgroundColor: 'rgba(255,255,255,0.06)' }]} />
      <View style={[styles.decorCircleSm, { backgroundColor: 'rgba(255,255,255,0.05)' }]} />

      <Animated.View style={[styles.content, animatedStyle]}>
        <Animated.View
          style={[
            badgeStyle,
            styles.badge,
            { backgroundColor: 'rgba(255,255,255,0.14)', borderRadius: radius.pill },
          ]}
        >
          <Icon name="fire" size={44} color="#FFD86B" />
        </Animated.View>

        <Text style={[typography.displayLg, { color: '#FFFFFF', marginTop: spacing.lg }]}>
          Agnivra
        </Text>
        <Text
          style={[
            typography.body,
            { color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginTop: spacing.xs },
          ]}
        >
          Answer. Earn. Withdraw.
        </Text>
      </Animated.View>
    </GradientView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  badge: {
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },
  decorCircleLg: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    top: -80,
    right: -80,
  },
  decorCircleSm: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    bottom: -60,
    left: -60,
  },
});
