import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, View, ViewToken } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Button } from '@components/Button';
import { storage, StorageKeys } from '@storage/mmkv';
import { AuthStackParamList } from '@navigation/types';

const { width } = Dimensions.get('window');

interface Slide {
  icon: string;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    icon: 'clipboard-text-outline',
    title: 'Share your opinion',
    description: 'Answer short surveys on topics you care about and shape products you use every day.',
  },
  {
    icon: 'wallet-outline',
    title: 'Get rewarded instantly',
    description: 'Earn coins for every completed survey and watched video — credited straight to your wallet.',
  },
  {
    icon: 'bank-transfer',
    title: 'Withdraw anytime',
    description: 'Cash out your earnings directly to your UPI ID whenever you want, no minimum hassle.',
  },
];

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  const { colors, spacing, typography, radius } = useAppTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<Slide>>(null);

  const isLast = activeIndex === slides.length - 1;

  const handleViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0]?.index != null) setActiveIndex(viewableItems[0].index);
  }).current;

  const finishOnboarding = () => {
    storage.set(StorageKeys.onboardingCompleted, true);
    navigation.replace('Login');
  };

  const handleNext = () => {
    if (isLast) {
      finishOnboarding();
      return;
    }
    listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
  };

  return (
    <Screen padded={false} style={styles.container}>
      <View style={styles.skipRow}>
        <Text
          style={[typography.bodySm, { color: colors.textSecondary, padding: spacing.md }]}
          onPress={finishOnboarding}
        >
          Skip
        </Text>
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={item => item.title}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={handleViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: colors.primaryContainer, borderRadius: radius.xl },
              ]}
            >
              <Icon name={item.icon} size={72} color={colors.primary} />
            </View>
            <Text style={[typography.headline, { color: colors.textPrimary, marginTop: spacing.xl }]}>
              {item.title}
            </Text>
            <Text
              style={[
                typography.body,
                { color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm },
              ]}
            >
              {item.description}
            </Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {slides.map((slide, index) => (
            <View
              key={slide.title}
              style={[
                styles.dot,
                {
                  backgroundColor: index === activeIndex ? colors.primary : colors.border,
                  width: index === activeIndex ? 20 : 8,
                },
              ]}
            />
          ))}
        </View>
        <Button label={isLast ? 'Get Started' : 'Next'} onPress={handleNext} fullWidth size="lg" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipRow: {
    alignItems: 'flex-end',
  },
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconCircle: {
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 20,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});
