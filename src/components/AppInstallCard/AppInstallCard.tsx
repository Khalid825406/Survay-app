import React, { useEffect, useRef, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { useToast } from '@components/Toast';
import { useClaimAppInstall } from '@features/appInstall/hooks/useAppInstallOffers';
import { getApiErrorMessage } from '@utils/apiError';
import { AppInstallOffer } from '@/types';

interface AppInstallCardProps {
  offer: AppInstallOffer;
}

// Gives the store page (and an actual install) time to happen before the
// reward can be claimed — there is no reliable way to verify a real install
// without dangerous package-visibility permissions, so this is a deliberate
// friction step rather than a guarantee.
const CLAIM_UNLOCK_SECONDS = 15;

type CardState = 'idle' | 'pending' | 'ready' | 'claimed';

export function AppInstallCard({ offer }: AppInstallCardProps) {
  const { colors, radius, spacing, typography } = useAppTheme();
  const { show } = useToast();
  const claimAppInstall = useClaimAppInstall();

  const [state, setState] = useState<CardState>('idle');
  const [secondsLeft, setSecondsLeft] = useState(CLAIM_UNLOCK_SECONDS);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const onInstallPress = async () => {
    try {
      await Linking.openURL(offer.storeUrl);
    } catch {
      show({ message: 'Could not open the store page.', type: 'error' });
      return;
    }

    setState('pending');
    setSecondsLeft(CLAIM_UNLOCK_SECONDS);
    timerRef.current = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setState('ready');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const onClaimPress = async () => {
    try {
      const response = await claimAppInstall.mutateAsync(offer.id);
      setState('claimed');
      if (response.rewardCoins > 0) {
        show({ message: `+${response.rewardCoins} coins earned!`, type: 'success' });
      }
    } catch (error) {
      show({ message: getApiErrorMessage(error, 'Could not claim reward.'), type: 'error' });
    }
  };

  return (
    <Card variant="elevated">
      <View style={styles.row}>
        <FastImage
          source={{ uri: offer.iconUrl }}
          style={[styles.icon, { borderRadius: radius.md }]}
          resizeMode={FastImage.resizeMode.cover}
        />

        <View style={{ marginLeft: spacing.sm, flex: 1 }}>
          <Text style={[typography.body, { color: colors.textPrimary }]} numberOfLines={1}>
            {offer.title}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
            {offer.description}
          </Text>
          <View style={styles.rewardRow}>
            <Icon name="hexagon-multiple" size={14} color={colors.secondary} />
            <Text style={[typography.caption, { color: colors.secondary, fontWeight: '700' }]}>
              +{offer.rewardCoins} coins
            </Text>
          </View>
        </View>

        <View style={{ marginLeft: spacing.sm }}>
          {state === 'idle' ? (
            <Button label="Install" onPress={onInstallPress} size="sm" />
          ) : state === 'pending' ? (
            <Button label={`Wait ${secondsLeft}s`} onPress={() => undefined} size="sm" variant="outline" disabled />
          ) : state === 'ready' ? (
            <Button
              label="Claim"
              onPress={onClaimPress}
              size="sm"
              loading={claimAppInstall.isPending}
              variant="secondary"
            />
          ) : (
            <Icon name="check-circle" size={26} color={colors.success} />
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 48,
    height: 48,
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
});
