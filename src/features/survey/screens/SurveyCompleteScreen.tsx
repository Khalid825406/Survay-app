import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CommonActions } from '@react-navigation/native';
import { useAppTheme } from '@theme/ThemeProvider';
import { palette } from '@theme/colors';
import { Screen } from '@components/Screen';
import { Button } from '@components/Button';
import { GradientView } from '@components/GradientView';
import { AppStackParamList } from '@navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'SurveyComplete'>;

const CONFETTI = [
  { icon: 'star-four-points', color: palette.gold300, top: 20, left: '12%' as const, delay: 0 },
  { icon: 'hexagon-multiple', color: palette.mint300, top: 60, left: '78%' as const, delay: 120 },
  { icon: 'star-four-points', color: palette.indigo300, top: 140, left: '85%' as const, delay: 240 },
  { icon: 'hexagon-multiple', color: palette.gold300, top: 160, left: '8%' as const, delay: 360 },
];

export function SurveyCompleteScreen({ route, navigation }: Props) {
  const { rewardCoins } = route.params;
  const { colors, gradients, radius, spacing, typography } = useAppTheme();

  const circleScale = useSharedValue(0);
  const checkScale = useSharedValue(0);
  const coinsOpacity = useSharedValue(0);
  const coinsTranslateY = useSharedValue(12);
  const confettiOpacity = useSharedValue(0);
  const confettiFloat = useSharedValue(0);

  useEffect(() => {
    circleScale.value = withSequence(withSpring(1.1, { damping: 8 }), withSpring(1, { damping: 10 }));
    checkScale.value = withDelay(150, withSpring(1, { damping: 9 }));
    coinsOpacity.value = withDelay(350, withTiming(1, { duration: 300 }));
    coinsTranslateY.value = withDelay(350, withTiming(0, { duration: 300 }));
    confettiOpacity.value = withDelay(200, withTiming(1, { duration: 400 }));
    confettiFloat.value = withRepeat(withSequence(withTiming(1, { duration: 1400 }), withTiming(0, { duration: 1400 })), -1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: circleScale.value }] }));
  const checkStyle = useAnimatedStyle(() => ({ transform: [{ scale: checkScale.value }] }));
  const coinsStyle = useAnimatedStyle(() => ({
    opacity: coinsOpacity.value,
    transform: [{ translateY: coinsTranslateY.value }],
  }));
  const confettiStyle = useAnimatedStyle(() => ({
    opacity: confettiOpacity.value,
    transform: [{ translateY: confettiFloat.value * -10 }],
  }));

  const goHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'MainTabs', params: { screen: 'Home' } }],
      }),
    );
  };

  return (
    <Screen>
      <View style={styles.container}>
        {CONFETTI.map((item, i) => (
          <Animated.View
            key={i}
            style={[confettiStyle, { position: 'absolute', top: item.top, left: item.left }]}
          >
            <Icon name={item.icon} size={22} color={item.color} />
          </Animated.View>
        ))}

        <Animated.View style={[styles.circle, circleStyle, { borderRadius: radius.pill }]}>
          <GradientView colors={gradients.success} angle={135} style={[styles.circleInner, { borderRadius: radius.pill }]}>
            <Animated.View style={checkStyle}>
              <Icon name="check-bold" size={64} color="#FFFFFF" />
            </Animated.View>
          </GradientView>
        </Animated.View>

        <Text style={[typography.displaySm, { color: colors.textPrimary, marginTop: spacing.xl }]}>
          Survey Complete!
        </Text>
        <Text
          style={[
            typography.body,
            { color: colors.textSecondary, marginTop: spacing.xs, textAlign: 'center' },
          ]}
        >
          Thanks for sharing your opinion. Your reward has been added to your wallet.
        </Text>

        <Animated.View style={[coinsStyle, { marginTop: spacing.xl, borderRadius: radius.pill, overflow: 'hidden' }]}>
          <GradientView colors={gradients.gold} angle={100} style={styles.coinsPill}>
            <Icon name="hexagon-multiple" size={22} color="#12131C" />
            <Text style={[typography.title, { color: '#12131C', marginLeft: spacing.xs }]}>
              +{rewardCoins} coins
            </Text>
          </GradientView>
        </Animated.View>
      </View>

      <View style={{ paddingBottom: spacing.lg }}>
        <Button label="Go Home" onPress={goHome} fullWidth size="lg" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 140,
    height: 140,
    overflow: 'hidden',
  },
  circleInner: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
