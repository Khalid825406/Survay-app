import React from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { EmptyState } from '@components/EmptyState';
import { ErrorState } from '@components/ErrorState';
import { Skeleton } from '@components/Skeleton';
import { AppInstallCard } from '@components/AppInstallCard';
import { useAppInstallOffers } from '@features/appInstall/hooks/useAppInstallOffers';

export function AppInstallListScreen() {
  const { colors, spacing, typography } = useAppTheme();
  const { data, isLoading, isError, isFetching, refetch } = useAppInstallOffers();

  return (
    <Screen edges={['top', 'left', 'right']}>
      <View style={{ paddingTop: spacing.lg }}>
        <Text style={[typography.headline, { color: colors.textPrimary }]}>Install & Earn</Text>
        <Text style={[typography.bodySm, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
          Install these apps and earn coins for each one.
        </Text>
      </View>

      {isLoading ? (
        <View style={{ marginTop: spacing.lg, gap: spacing.md }}>
          <Skeleton height={220} borderRadius={16} />
          <Skeleton height={220} borderRadius={16} />
        </View>
      ) : isError ? (
        <ErrorState onRetry={refetch} message="Could not load app install offers." />
      ) : (
        <FlatList
          data={data ?? []}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingVertical: spacing.lg, gap: spacing.md }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} tintColor={colors.primary} />
          }
          renderItem={({ item }) => <AppInstallCard offer={item} />}
          ListEmptyComponent={
            <EmptyState
              icon="cellphone-arrow-down"
              title="No offers right now"
              message="Check back soon — new apps to install are added regularly."
            />
          }
        />
      )}
    </Screen>
  );
}
