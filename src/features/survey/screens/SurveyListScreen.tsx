import React, { useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { SurveyCard } from '@components/SurveyCard';
import { EmptyState } from '@components/EmptyState';
import { ErrorState } from '@components/ErrorState';
import { Skeleton } from '@components/Skeleton';
import { TabPills } from '@components/TabPills';
import { useSurveyList } from '@features/survey/hooks/useSurveys';
import { AppStackParamList } from '@navigation/types';
import { Survey, SurveyStatus } from '@/types';

type Tab = Extract<SurveyStatus, 'active' | 'completed'>;

export function SurveyListScreen() {
  const { colors, spacing, typography } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const [tab, setTab] = useState<Tab>('active');
  const { data, isLoading, isError, isFetching, refetch } = useSurveyList({ status: tab });

  const openSurvey = (survey: Survey) => {
    navigation.navigate('SurveyDetail', { surveyId: survey.id });
  };

  return (
    <Screen edges={['top', 'left', 'right']}>
      <View style={{ paddingTop: spacing.lg }}>
        <Text style={[typography.headline, { color: colors.textPrimary }]}>Surveys</Text>

        <View style={{ marginTop: spacing.md }}>
          <TabPills
            options={[
              { value: 'active' as Tab, label: 'Active' },
              { value: 'completed' as Tab, label: 'Completed' },
            ]}
            value={tab}
            onChange={setTab}
          />
        </View>
      </View>

      {isLoading ? (
        <View style={{ marginTop: spacing.lg, gap: spacing.md }}>
          {[1, 2, 3].map(i => (
            <Skeleton key={i} height={190} borderRadius={16} />
          ))}
        </View>
      ) : isError ? (
        <ErrorState onRetry={refetch} message="Could not load surveys." />
      ) : (
        <FlatList
          data={data?.items ?? []}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingVertical: spacing.lg, gap: spacing.md }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={refetch} tintColor={colors.primary} />
          }
          renderItem={({ item }) => <SurveyCard survey={item} onPress={openSurvey} />}
          ListEmptyComponent={
            <EmptyState
              icon={tab === 'active' ? 'clipboard-text-outline' : 'clipboard-check-outline'}
              title={tab === 'active' ? 'No active surveys right now' : 'No completed surveys yet'}
              message={
                tab === 'active'
                  ? 'Check back soon — new surveys are added regularly.'
                  : 'Surveys you complete will show up here.'
              }
            />
          }
        />
      )}
    </Screen>
  );
}
