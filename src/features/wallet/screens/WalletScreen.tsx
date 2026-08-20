import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { WalletCard } from '@components/WalletCard';
import { RewardCard } from '@components/RewardCard';
import { EmptyState } from '@components/EmptyState';
import { ErrorState } from '@components/ErrorState';
import { Skeleton } from '@components/Skeleton';
import { TabPills } from '@components/TabPills';
import { useAppSelector } from '@redux/hooks';
import { useRewardHistory, useWalletTransactions } from '@features/wallet/hooks/useWallet';
import { formatRelativeTime } from '@utils/formatDate';
import { AppStackParamList } from '@navigation/types';
import { RewardHistoryItem, WalletTransaction } from '@/types';

type Tab = 'transactions' | 'rewards';

export function WalletScreen() {
  const { colors, spacing, typography } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const wallet = useAppSelector(state => state.wallet);
  const [tab, setTab] = useState<Tab>('transactions');

  const transactionsQuery = useWalletTransactions();
  const rewardsQuery = useRewardHistory();

  const activeQuery = tab === 'transactions' ? transactionsQuery : rewardsQuery;

  return (
    <Screen scroll onRefresh={activeQuery.refetch} refreshing={activeQuery.isFetching}>
      <View style={{ paddingTop: spacing.lg }}>
        <Text style={[typography.headline, { color: colors.textPrimary }]}>Wallet</Text>

        <View style={{ marginTop: spacing.lg }}>
          <WalletCard
            walletBalance={wallet.walletBalance}
            coinBalance={wallet.coinBalance}
            todaysReward={wallet.todaysReward}
          />
        </View>

        <View style={{ marginTop: spacing.md }}>
          <Button label="Withdraw to UPI" onPress={() => navigation.navigate('Withdraw')} fullWidth />
        </View>

        <View style={{ marginTop: spacing.xl }}>
          <TabPills
            options={[
              { value: 'transactions' as Tab, label: 'Transactions' },
              { value: 'rewards' as Tab, label: 'Reward History' },
            ]}
            value={tab}
            onChange={setTab}
          />
        </View>

        <View style={{ marginTop: spacing.md, marginBottom: spacing.xl }}>
          {activeQuery.isLoading ? (
            <View style={{ gap: spacing.sm }}>
              <Skeleton height={56} />
              <Skeleton height={56} />
              <Skeleton height={56} />
            </View>
          ) : activeQuery.isError ? (
            <ErrorState onRetry={activeQuery.refetch} message="Could not load wallet history." />
          ) : tab === 'transactions' ? (
            <TransactionsList items={transactionsQuery.data?.items ?? []} />
          ) : (
            <RewardsList items={rewardsQuery.data?.items ?? []} />
          )}
        </View>
      </View>
    </Screen>
  );
}

function TransactionsList({ items }: { items: WalletTransaction[] }) {
  const { colors } = useAppTheme();

  if (items.length === 0) {
    return <EmptyState icon="swap-horizontal" title="No transactions yet" />;
  }

  const iconByType = {
    reward: 'clipboard-check-outline',
    withdrawal: 'bank-transfer-out',
    bonus: 'gift-outline',
    adjustment: 'tune-variant',
  } as const;

  const statusToneByStatus = {
    completed: 'success',
    pending: 'warning',
    failed: 'error',
  } as const;

  return (
    <Card variant="outlined" padded>
      {items.map((item, i) => (
        <View key={item.id}>
          <RewardCard
            icon={iconByType[item.type]}
            title={item.description}
            subtitle={formatRelativeTime(item.createdAt)}
            amountLabel={`${item.amount >= 0 ? '+' : ''}₹${Math.abs(item.amount).toFixed(0)}`}
            amountPositive={item.amount >= 0}
            statusLabel={item.status !== 'completed' ? item.status : undefined}
            statusTone={statusToneByStatus[item.status]}
          />
          {i < items.length - 1 ? <View style={{ height: 1, backgroundColor: colors.divider }} /> : null}
        </View>
      ))}
    </Card>
  );
}

function RewardsList({ items }: { items: RewardHistoryItem[] }) {
  const { colors } = useAppTheme();

  if (items.length === 0) {
    return <EmptyState icon="gift-outline" title="No rewards yet" message="Complete surveys or watch videos to earn coins." />;
  }

  return (
    <Card variant="outlined" padded>
      {items.map((item, i) => (
        <View key={item.id}>
          <RewardCard
            icon={
              item.sourceType === 'survey'
                ? 'clipboard-check-outline'
                : item.sourceType === 'video_ad'
                  ? 'play-circle-outline'
                  : item.sourceType === 'app_install'
                    ? 'cellphone-arrow-down'
                    : 'gift-outline'
            }
            title={item.title}
            subtitle={formatRelativeTime(item.createdAt)}
            amountLabel={`+${item.coinsEarned}`}
          />
          {i < items.length - 1 ? <View style={{ height: 1, backgroundColor: colors.divider }} /> : null}
        </View>
      ))}
    </Card>
  );
}
