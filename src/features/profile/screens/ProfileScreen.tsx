import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppTheme, ThemeMode } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { GradientView } from '@components/GradientView';
import { useToast } from '@components/Toast';
import { useAppSelector } from '@redux/hooks';
import { useRewardHistory } from '@features/wallet/hooks/useWallet';
import { useLogout } from '@features/authentication/hooks/useAuth';
import { AppStackParamList } from '@navigation/types';

const modeOptions: { value: ThemeMode; label: string; icon: string }[] = [
  { value: 'light', label: 'Light', icon: 'white-balance-sunny' },
  { value: 'dark', label: 'Dark', icon: 'moon-waning-crescent' },
  { value: 'system', label: 'System', icon: 'theme-light-dark' },
];

const moreRows: { icon: string; label: string }[] = [
  { icon: 'translate', label: 'Language' },
  { icon: 'bell-outline', label: 'Notification Settings' },
];

/** On-gradient text is always light, independent of light/dark app theme. */
const onGradient = {
  primary: '#FFFFFF',
  secondary: 'rgba(255,255,255,0.75)',
  glassBg: 'rgba(255,255,255,0.16)',
  glassBorder: 'rgba(255,255,255,0.24)',
};

export function ProfileScreen() {
  const { colors, gradients, spacing, typography, radius, mode, setMode } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { show } = useToast();
  const profile = useAppSelector(state => state.user.profile);
  const wallet = useAppSelector(state => state.wallet);
  const rewardHistoryQuery = useRewardHistory();
  const logout = useLogout();

  const initials = (profile?.name ?? 'G')
    .split(' ')
    .map(part => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <Screen scroll padded={false}>
      <View style={[styles.headerWrap, { borderRadius: radius.xl, margin: spacing.md }]}>
        <GradientView colors={gradients.hero} angle={135} style={styles.fill} />
        <View style={[styles.decorCircle, { backgroundColor: 'rgba(255,255,255,0.06)' }]} />

        <View style={{ padding: spacing.lg, alignItems: 'center' }}>
          <View style={[styles.avatar, { backgroundColor: onGradient.glassBg, borderColor: onGradient.glassBorder }]}>
            <Text style={[typography.displaySm, { color: onGradient.primary }]}>{initials}</Text>
          </View>

          <Text style={[typography.title, { color: onGradient.primary, marginTop: spacing.sm }]}>
            {profile?.name ?? 'Guest User'}
          </Text>
          {profile?.phone ? (
            <Text style={[typography.bodySm, { color: onGradient.secondary, marginTop: 2 }]}>
              +91 {profile.phone}
            </Text>
          ) : null}
          {profile?.email ? (
            <Text style={[typography.bodySm, { color: onGradient.secondary }]}>{profile.email}</Text>
          ) : null}

          <Pressable
            onPress={() => navigation.navigate('EditProfile')}
            style={[
              styles.editPill,
              { backgroundColor: onGradient.glassBg, borderColor: onGradient.glassBorder, borderRadius: radius.pill, marginTop: spacing.md },
            ]}
          >
            <Icon name="pencil-outline" size={14} color={onGradient.primary} />
            <Text style={[typography.bodySm, { color: onGradient.primary, marginLeft: 6, fontWeight: '600' }]}>
              Edit Profile
            </Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.statsRow,
            { marginHorizontal: spacing.lg, marginBottom: spacing.lg, backgroundColor: onGradient.glassBg, borderColor: onGradient.glassBorder, borderRadius: radius.lg },
          ]}
        >
          <View style={styles.statItem}>
            <Text style={[typography.title, { color: onGradient.primary }]}>{wallet.coinBalance}</Text>
            <Text style={[typography.caption, { color: onGradient.secondary }]}>Coins</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: onGradient.glassBorder }]} />
          <View style={styles.statItem}>
            <Text style={[typography.title, { color: onGradient.primary }]}>
              {rewardHistoryQuery.data?.items.length ?? '—'}
            </Text>
            <Text style={[typography.caption, { color: onGradient.secondary }]}>Rewards Earned</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: onGradient.glassBorder }]} />
          <View style={styles.statItem}>
            <Text style={[typography.title, { color: onGradient.primary }]}>₹{wallet.walletBalance.toFixed(0)}</Text>
            <Text style={[typography.caption, { color: onGradient.secondary }]}>Balance</Text>
          </View>
        </View>
      </View>

      <View style={{ paddingHorizontal: spacing.md }}>
        <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.md, marginBottom: spacing.sm }]}>
          Appearance
        </Text>
        <Card variant="outlined" padded={false}>
          {modeOptions.map((option, index) => (
            <Pressable
              key={option.value}
              onPress={() => setMode(option.value)}
              style={({ pressed }) => [
                styles.row,
                {
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.md,
                  borderTopWidth: index === 0 ? 0 : 1,
                  borderTopColor: colors.divider,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Icon name={option.icon} size={20} color={colors.textSecondary} />
              <Text style={[typography.body, { color: colors.textPrimary, marginLeft: spacing.sm, flex: 1 }]}>
                {option.label}
              </Text>
              {mode === option.value ? (
                <Icon name="check-circle" size={20} color={colors.primary} />
              ) : (
                <View style={[styles.radioEmpty, { borderRadius: radius.pill, borderColor: colors.border }]} />
              )}
            </Pressable>
          ))}
        </Card>

        <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          More
        </Text>
        <Card variant="outlined" padded={false}>
          {moreRows.map((row, index) => (
            <Pressable
              key={row.label}
              onPress={() => show({ message: `${row.label} is coming soon.`, type: 'info' })}
              style={({ pressed }) => [
                styles.row,
                {
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.md,
                  borderTopWidth: index === 0 ? 0 : 1,
                  borderTopColor: colors.divider,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Icon name={row.icon} size={20} color={colors.textSecondary} />
              <Text style={[typography.body, { color: colors.textPrimary, marginLeft: spacing.sm, flex: 1 }]}>
                {row.label}
              </Text>
              <Icon name="chevron-right" size={20} color={colors.textDisabled} />
            </Pressable>
          ))}
        </Card>

        <View style={{ marginTop: spacing.xl }}>
          <Button label="Logout" onPress={logout} variant="outline" fullWidth />
        </View>

        <Text style={[typography.caption, { color: colors.textDisabled, textAlign: 'center', marginTop: spacing.lg, marginBottom: spacing.xl }]}>
          Agnivra · v1.0.0
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerWrap: {
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorCircle: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -60,
    right: -50,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  editPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
  },
  statsRow: {
    flexDirection: 'row',
    borderWidth: 1,
    paddingVertical: 14,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioEmpty: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
  },
});
