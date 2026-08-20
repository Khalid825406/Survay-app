import React from 'react';
import { Text, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { Loader } from '@components/Loader';
import { ErrorState } from '@components/ErrorState';
import { useSurveyDetail } from '@features/survey/hooks/useSurveys';
import { sessionStarted } from '@redux/slices/surveySlice';
import { useAppDispatch } from '@redux/hooks';
import { AppStackParamList } from '@navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'SurveyDetail'>;

export function SurveyDetailScreen({ route, navigation }: Props) {
  const { surveyId } = route.params;
  const { colors, radius, spacing, typography } = useAppTheme();
  const dispatch = useAppDispatch();
  const { data: survey, isLoading, isError, refetch } = useSurveyDetail(surveyId);

  if (isLoading) {
    return (
      <Screen>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Loader fullScreen={false} />
        </View>
      </Screen>
    );
  }

  if (isError || !survey) {
    return (
      <Screen>
        <ErrorState onRetry={refetch} message="Could not load this survey." />
      </Screen>
    );
  }

  const handleStart = () => {
    dispatch(sessionStarted({ surveyId: survey.id }));
    navigation.navigate('SurveyTake', { surveyId: survey.id });
  };

  return (
    <Screen scroll edges={['left', 'right']} padded={false}>
      {survey.imageUrl ? (
        <FastImage source={{ uri: survey.imageUrl }} style={{ width: '100%', height: 220 }} resizeMode={FastImage.resizeMode.cover} />
      ) : null}

      <View style={{ padding: spacing.md }}>
        <Text
          style={[
            typography.overline,
            {
              color: colors.primary,
              backgroundColor: colors.primaryContainer,
              borderRadius: radius.pill,
              alignSelf: 'flex-start',
              paddingHorizontal: 10,
              paddingVertical: 4,
            },
          ]}
        >
          {survey.category}
        </Text>

        <Text style={[typography.displaySm, { color: colors.textPrimary, marginTop: spacing.sm }]}>
          {survey.title}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xs }]}>
          {survey.description}
        </Text>

        <Card variant="outlined" style={{ marginTop: spacing.lg, flexDirection: 'row', justifyContent: 'space-around' }}>
          <View style={{ alignItems: 'center' }}>
            <Icon name="clock-outline" size={22} color={colors.textSecondary} />
            <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: 4 }]}>
              {survey.estimatedMinutes} min
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Duration</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Icon name="circle-multiple-outline" size={22} color={colors.textSecondary} />
            <Text style={[typography.subtitle, { color: colors.textPrimary, marginTop: 4 }]}>
              {survey.totalQuestions}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Questions</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Icon name="hexagon-multiple" size={22} color={colors.secondary} />
            <Text style={[typography.subtitle, { color: colors.secondary, marginTop: 4 }]}>
              {survey.rewardCoins}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>Coins</Text>
          </View>
        </Card>

        <View style={{ marginTop: spacing.xxl }}>
          <Button
            label={survey.status === 'completed' ? 'Already Completed' : 'Start Survey'}
            onPress={handleStart}
            disabled={survey.status === 'completed'}
            fullWidth
            size="lg"
          />
        </View>
      </View>
    </Screen>
  );
}
