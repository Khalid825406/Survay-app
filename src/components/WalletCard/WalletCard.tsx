import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { GradientView } from '@components/GradientView';

interface WalletCardProps {
  walletBalance: number;
  coinBalance: number;
  todaysReward?: number;
}

/** On-gradient text is always light, independent of light/dark app theme. */
const onGradient = {
  primary: '#FFFFFF',
  secondary: 'rgba(255,255,255,0.72)',
  glassBg: 'rgba(255,255,255,0.14)',
  glassBorder: 'rgba(255,255,255,0.22)',
};

export function WalletCard({ walletBalance, coinBalance, todaysReward }: WalletCardProps) {
  const { gradients, radius, spacing, typography } = useAppTheme();

  return (
    <View style={[styles.wrap, { borderRadius: radius.xl }]}>
      {/* Pure background layer — sized entirely by the sibling content View below,
          never by its own children, so it can't cause height-measurement issues. */}
      <GradientView colors={gradients.wallet} angle={135} style={styles.fill} />

      <View style={{ padding: spacing.lg, paddingBottom: spacing.lg }}>
        <View style={[styles.decorCircleLg, { backgroundColor: 'rgba(255,255,255,0.06)' }]} />
        <View style={[styles.decorCircleSm, { backgroundColor: 'rgba(255,255,255,0.05)' }]} />

        <View style={styles.headerRow}>
          <Text style={[typography.caption, { color: onGradient.secondary, letterSpacing: 1 }]}>
            TOTAL BALANCE
          </Text>
          <View style={[styles.iconBadge, { backgroundColor: onGradient.glassBg, borderRadius: radius.pill }]}>
            <Icon name="wallet-outline" size={16} color={onGradient.primary} />
          </View>
        </View>

        <Text style={[typography.displayLg, { color: onGradient.primary, marginTop: spacing.xxs }]}>
          ₹{walletBalance.toFixed(2)}
        </Text>

        <View
          style={[
            styles.statsRow,
            {
              marginTop: spacing.lg,
              backgroundColor: onGradient.glassBg,
              borderColor: onGradient.glassBorder,
              borderRadius: radius.lg,
              paddingVertical: spacing.sm + 2,
              paddingHorizontal: spacing.sm,
            },
          ]}
        >
          <View style={styles.statItem}>
            <Icon name="hexagon-multiple" size={18} color="#FFD86B" />
            <View style={{ marginLeft: 8 }}>
              <Text style={[typography.caption, { color: onGradient.secondary }]}>Coins</Text>
              <Text style={[typography.subtitle, { color: onGradient.primary }]}>{coinBalance}</Text>
            </View>
          </View>

          {todaysReward !== undefined ? (
            <>
              <View style={[styles.statDivider, { backgroundColor: onGradient.glassBorder }]} />
              <View style={styles.statItem}>
                <Icon name="star-four-points" size={18} color="#7CF5C4" />
                <View style={{ marginLeft: 8 }}>
                  <Text style={[typography.caption, { color: onGradient.secondary }]}>Today</Text>
                  <Text style={[typography.subtitle, { color: onGradient.primary }]}>+{todaysReward}</Text>
                </View>
              </View>
            </>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconBadge: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 8,
  },
  decorCircleLg: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    top: -60,
    right: -40,
  },
  decorCircleSm: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    bottom: -30,
    left: -20,
  },
});
