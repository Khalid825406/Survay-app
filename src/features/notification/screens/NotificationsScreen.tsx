import React from 'react';
import { FlatList, Pressable, RefreshControl, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { EmptyState } from '@components/EmptyState';
import { ErrorState } from '@components/ErrorState';
import { Skeleton } from '@components/Skeleton';
import { useMarkNotificationRead, useNotifications } from '@features/notification/hooks/useNotifications';
import { formatRelativeTime } from '@utils/formatDate';
import { AppNotification, NotificationCategory } from '@/types';

const iconByCategory: Record<NotificationCategory, string> = {
  survey: 'clipboard-text-outline',
  reward: 'hexagon-multiple',
  promotional: 'bullhorn-outline',
  system: 'information-outline',
};

export function NotificationsScreen() {
  const { colors, radius, spacing, typography } = useAppTheme();
  const { data, isLoading, isError, isFetching, refetch } = useNotifications();
  const markRead = useMarkNotificationRead();

  const handlePress = (item: AppNotification) => {
    if (!item.read) markRead.mutate(item.id);
  };

  return (
    <Screen edges={['top', 'left', 'right']}>
      <View style={{ paddingTop: spacing.lg }}>
        <Text style={[typography.headline, { color: colors.textPrimary }]}>Notifications</Text>
      </View>

      {isLoading ? (
        <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
          <Skeleton height={72} borderRadius={16} />
          <Skeleton height={72} borderRadius={16} />
          <Skeleton height={72} borderRadius={16} />
        </View>
      ) : isError ? (
        <ErrorState onRetry={refetch} message="Could not load notifications." />
      ) : (
        <FlatList
          data={data?.items ?? []}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingVertical: spacing.lg, gap: spacing.sm }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} tintColor={colors.primary} />
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => handlePress(item)}
              style={{
                flexDirection: 'row',
                padding: spacing.md,
                borderRadius: radius.lg,
                backgroundColor: item.read ? colors.surface : colors.primaryContainer,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: radius.pill,
                  backgroundColor: colors.surfaceVariant,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name={iconByCategory[item.category]} size={20} color={colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.sm }}>
                <Text style={[typography.body, { color: colors.textPrimary, fontWeight: item.read ? '400' : '700' }]}>
                  {item.title}
                </Text>
                <Text style={[typography.bodySm, { color: colors.textSecondary, marginTop: 2 }]} numberOfLines={2}>
                  {item.body}
                </Text>
                <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                  {formatRelativeTime(item.createdAt)}
                </Text>
              </View>
              {!item.read ? (
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: colors.primary,
                    marginTop: 4,
                  }}
                />
              ) : null}
            </Pressable>
          )}
          ListEmptyComponent={
            <EmptyState icon="bell-outline" title="No notifications yet" message="We'll let you know when something needs your attention." />
          }
        />
      )}
    </Screen>
  );
}
