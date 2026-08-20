import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { WalletCard } from '@components/WalletCard';
import { SurveyCard } from '@components/SurveyCard';
import { BannerCarousel } from '@components/BannerCarousel';
import { AdBanner } from '@components/AdBanner';
import { Skeleton } from '@components/Skeleton';
import { EmptyState } from '@components/EmptyState';
import { useAppSelector } from '@redux/hooks';
import { useSurveyList } from '@features/survey/hooks/useSurveys';
import { useBanners } from '@features/banner/hooks/useBanners';
import { useWalletSummary } from '@features/wallet/hooks/useWallet';
import { useCustomVideoAds } from '@features/advertisement/hooks/useAds';
import { useAppInstallOffers } from '@features/appInstall/hooks/useAppInstallOffers';
import { AppStackParamList } from '@navigation/types';
import { Survey } from '@/types';

export function HomeScreen() {
  const { colors, spacing, typography } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();

  const profile = useAppSelector(state => state.user.profile);
  const wallet = useAppSelector(state => state.wallet);
  const unreadCount = useAppSelector(state => state.notification.unreadCount);

  const walletQuery = useWalletSummary();
  const surveysQuery = useSurveyList({ status: 'active' });
  const bannersQuery = useBanners('home');
  const customAdsQuery = useCustomVideoAds();
  const appInstallOffersQuery = useAppInstallOffers();

  const openSurvey = (survey: Survey) => navigation.navigate('SurveyDetail', { surveyId: survey.id });
  const surveys = surveysQuery.data?.items ?? [];
  const featuredSurvey = surveys[0];
  const latestSurveys = surveys.slice(1, 4);
  const featuredAd = customAdsQuery.data?.[0];

  return (
    <Screen
      scroll
      onRefresh={() => {
        walletQuery.refetch();
        surveysQuery.refetch();
      }}
      refreshing={walletQuery.isFetching}
    >
      <View style={{ paddingTop: spacing.lg }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: colors.primaryContainer,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={[typography.title, { color: colors.primary }]}>
                {(profile?.name ?? 'G').charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={{ marginLeft: spacing.sm, flexShrink: 1 }}>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>Welcome back</Text>
              <Text style={[typography.subtitle, { color: colors.textPrimary }]} numberOfLines={1}>
                {profile?.name ?? 'Guest'}
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <Pressable onPress={() => navigation.navigate('Leaderboard')} hitSlop={8}>
              <Icon name="trophy-outline" size={26} color={colors.textPrimary} />
            </Pressable>

            <Pressable onPress={() => navigation.navigate('Notifications')} hitSlop={8}>
              <View>
                <Icon name="bell-outline" size={26} color={colors.textPrimary} />
                {unreadCount > 0 ? (
                  <View
                    style={{
                      position: 'absolute',
                      top: -2,
                      right: -2,
                      minWidth: 16,
                      height: 16,
                      borderRadius: 8,
                      paddingHorizontal: 3,
                      backgroundColor: colors.error,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ color: colors.textInverse, fontSize: 10, fontWeight: '700' }}>
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </Text>
                  </View>
                ) : null}
              </View>
            </Pressable>
          </View>
        </View>

        <View style={{ marginTop: spacing.lg }}>
          <WalletCard
            walletBalance={wallet.walletBalance}
            coinBalance={wallet.coinBalance}
            todaysReward={wallet.todaysReward}
          />
        </View>

        <View style={{ marginTop: spacing.lg }}>
          <AdBanner />
        </View>

        {bannersQuery.data && bannersQuery.data.length > 0 ? (
          <View style={{ marginTop: spacing.xl }}>
            <BannerCarousel banners={bannersQuery.data} />
          </View>
        ) : null}

        {featuredSurvey ? (
          <View style={{ marginTop: spacing.xl }}>
            <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: spacing.sm }]}>
              Featured Survey
            </Text>
            <SurveyCard survey={featuredSurvey} onPress={openSurvey} />
          </View>
        ) : null}

        <View style={{ marginTop: spacing.xl }}>
          <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: spacing.sm }]}>
            Latest Surveys
          </Text>

          {surveysQuery.isLoading ? (
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Skeleton width={220} height={190} borderRadius={16} />
              <Skeleton width={220} height={190} borderRadius={16} />
            </View>
          ) : latestSurveys.length > 0 ? (
            <FlatList
              data={latestSurveys}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={{ width: spacing.sm }} />}
              renderItem={({ item }) => <SurveyCard survey={item} onPress={openSurvey} variant="compact" />}
            />
          ) : (
            <EmptyState icon="clipboard-text-outline" title="No more surveys right now" />
          )}
        </View>

        {featuredAd ? (
          <View style={{ marginTop: spacing.xl }}>
            <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: spacing.sm }]}>
              Watch & Earn
            </Text>
            <Card variant="elevated">
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: colors.primaryContainer,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="play-circle" size={26} color={colors.primary} />
                </View>
                <View style={{ marginLeft: spacing.sm, flex: 1 }}>
                  <Text style={[typography.body, { color: colors.textPrimary }]} numberOfLines={1}>
                    {featuredAd.title}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textSecondary }]}>
                    {featuredAd.durationSeconds}s · +{featuredAd.rewardCoins} coins
                  </Text>
                </View>
                <Button label="Watch" onPress={() => undefined} size="sm" />
              </View>
            </Card>
          </View>
        ) : null}

        {appInstallOffersQuery.data && appInstallOffersQuery.data.length > 0 ? (
          <View style={{ marginTop: spacing.xl }}>
            <Text style={[typography.subtitle, { color: colors.textPrimary, marginBottom: spacing.sm }]}>
              Install & Earn
            </Text>
            <Pressable onPress={() => navigation.navigate('AppInstalls')}>
              <Card variant="elevated">
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      backgroundColor: colors.primaryContainer,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="cellphone-arrow-down" size={26} color={colors.primary} />
                  </View>
                  <View style={{ marginLeft: spacing.sm, flex: 1 }}>
                    <Text style={[typography.body, { color: colors.textPrimary }]}>Install apps, earn coins</Text>
                    <Text style={[typography.caption, { color: colors.textSecondary }]}>
                      {appInstallOffersQuery.data.length} app{appInstallOffersQuery.data.length === 1 ? '' : 's'}{' '}
                      available · up to {Math.max(...appInstallOffersQuery.data.map(o => o.rewardCoins))} coins
                    </Text>
                  </View>
                  <Icon name="chevron-right" size={24} color={colors.textSecondary} />
                </View>
              </Card>
            </Pressable>
          </View>
        ) : null}

      </View>
    </Screen>
  );
}
