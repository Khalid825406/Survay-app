import React, { useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { ErrorState } from '@components/ErrorState';
import { EmptyState } from '@components/EmptyState';
import { Skeleton } from '@components/Skeleton';
import { TabPills } from '@components/TabPills';
import { useLeaderboard } from '@features/leaderboard/hooks/useLeaderboard';
import { LeaderboardEntry, LeaderboardPeriod } from '@/types';

const periods: { value: LeaderboardPeriod; label: string }[] = [
  { value: 'weekly', label: 'This Week' },
  { value: 'monthly', label: 'This Month' },
  { value: 'allTime', label: 'All Time' },
];

const podiumColors = ['#FFD700', '#C0C5CE', '#CD7F32'];

function initials(name: string): string {
  return name
    .split(' ')
    .map(part => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function LeaderboardScreen() {
  const { colors, radius, spacing, typography } = useAppTheme();
  const [period, setPeriod] = useState<LeaderboardPeriod>('weekly');
  const { data, isLoading, isError, isFetching, refetch } = useLeaderboard(period);

  const top3 = data?.slice(0, 3) ?? [];
  const rest = data?.slice(3) ?? [];
  // Reorder for podium display: 2nd, 1st, 3rd
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean) as LeaderboardEntry[];

  return (
    <Screen edges={['top', 'left', 'right']}>
      <View style={{ paddingTop: spacing.lg }}>
        <Text style={[typography.headline, { color: colors.textPrimary }]}>Leaderboard</Text>

        <View style={{ marginTop: spacing.md }}>
          <TabPills options={periods} value={period} onChange={setPeriod} />
        </View>
      </View>

      {isLoading ? (
        <View style={{ marginTop: spacing.xl, gap: spacing.sm }}>
          <Skeleton height={160} borderRadius={16} />
          <Skeleton height={56} />
          <Skeleton height={56} />
          <Skeleton height={56} />
        </View>
      ) : isError ? (
        <ErrorState onRetry={refetch} message="Could not load the leaderboard." />
      ) : (
        <FlatList
          data={rest}
          keyExtractor={item => item.userId}
          contentContainerStyle={{ paddingBottom: spacing.xl, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} tintColor={colors.primary} />
          }
          ListEmptyComponent={
            podiumOrder.length === 0 ? (
              <EmptyState
                icon="trophy-outline"
                title="No entries yet"
                message="Be the first to earn coins this period."
              />
            ) : null
          }
          ListHeaderComponent={
            podiumOrder.length > 0 ? (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  marginTop: spacing.xl,
                  marginBottom: spacing.xl,
                  gap: spacing.sm,
                }}
              >
                {podiumOrder.map(entry => {
                  const isFirst = entry.rank === 1;
                  return (
                    <View
                      key={entry.userId}
                      style={{
                        alignItems: 'center',
                        width: isFirst ? 100 : 84,
                      }}
                    >
                      <View
                        style={{
                          width: isFirst ? 64 : 52,
                          height: isFirst ? 64 : 52,
                          borderRadius: 999,
                          backgroundColor: entry.isCurrentUser ? colors.primaryContainer : colors.surfaceVariant,
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderWidth: 2,
                          borderColor: podiumColors[entry.rank - 1] ?? colors.border,
                        }}
                      >
                        <Text style={[typography.title, { color: colors.textPrimary }]}>
                          {initials(entry.name)}
                        </Text>
                      </View>
                      <Icon
                        name="crown"
                        size={isFirst ? 20 : 16}
                        color={podiumColors[entry.rank - 1]}
                        style={{ marginTop: -8 }}
                      />
                      <Text
                        style={[typography.bodySm, { color: colors.textPrimary, marginTop: 4, fontWeight: '600' }]}
                        numberOfLines={1}
                      >
                        {entry.isCurrentUser ? 'You' : entry.name.split(' ')[0]}
                      </Text>
                      <Text style={[typography.caption, { color: colors.secondary }]}>{entry.coinsEarned}</Text>
                    </View>
                  );
                })}
              </View>
            ) : null
          }
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.md,
                marginBottom: spacing.xs,
                borderRadius: radius.md,
                backgroundColor: item.isCurrentUser ? colors.primaryContainer : colors.surface,
                borderWidth: 1,
                borderColor: item.isCurrentUser ? colors.primary : colors.border,
              }}
            >
              <Text style={[typography.subtitle, { color: colors.textSecondary, width: 28 }]}>
                {item.rank}
              </Text>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: colors.surfaceVariant,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: spacing.sm,
                }}
              >
                <Text style={[typography.caption, { color: colors.textPrimary, fontWeight: '700' }]}>
                  {initials(item.name)}
                </Text>
              </View>
              <Text style={[typography.body, { color: colors.textPrimary, flex: 1 }]} numberOfLines={1}>
                {item.isCurrentUser ? 'You' : item.name}
              </Text>
              <Icon name="hexagon-multiple" size={16} color={colors.secondary} />
              <Text style={[typography.body, { color: colors.secondary, marginLeft: 4, fontWeight: '700' }]}>
                {item.coinsEarned}
              </Text>
            </View>
          )}
        />
      )}
    </Screen>
  );
}
