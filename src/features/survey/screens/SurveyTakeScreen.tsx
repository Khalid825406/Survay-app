import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppTheme } from '@theme/ThemeProvider';
import { Screen } from '@components/Screen';
import { Button } from '@components/Button';
import { Loader } from '@components/Loader';
import { ErrorState } from '@components/ErrorState';
import { useToast } from '@components/Toast';
import { useSurveyDetail, useSubmitSurvey } from '@features/survey/hooks/useSurveys';
import { QuestionRenderer } from '@features/survey/components/QuestionRenderer';
import { useAppDispatch, useAppSelector } from '@redux/hooks';
import { answerChanged, stepChanged, submitFailed, submitStarted, submitSucceeded } from '@redux/slices/surveySlice';
import { getApiErrorMessage } from '@utils/apiError';
import { AppStackParamList } from '@navigation/types';
import { SurveyAnswer, SurveyAnswerValue } from '@/types';

type Props = NativeStackScreenProps<AppStackParamList, 'SurveyTake'>;

function isAnswerFilled(value: SurveyAnswerValue): boolean {
  if (value == null) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

export function SurveyTakeScreen({ route, navigation }: Props) {
  const { surveyId } = route.params;
  const { colors, radius, spacing, typography } = useAppTheme();
  const dispatch = useAppDispatch();
  const { show } = useToast();
  const { data: survey, isLoading, isError, refetch } = useSurveyDetail(surveyId);
  const session = useAppSelector(state => state.survey.session);
  const submitSurvey = useSubmitSurvey();

  const currentQuestion = useMemo(() => {
    if (!survey || !session) return undefined;
    return survey.questions[session.currentQuestionIndex];
  }, [survey, session]);

  if (isLoading) {
    return (
      <Screen>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Loader fullScreen={false} />
        </View>
      </Screen>
    );
  }

  if (isError || !survey || !session || !currentQuestion) {
    return (
      <Screen>
        <ErrorState
          message="We couldn't load this question. Please go back and try again."
          onRetry={refetch}
        />
      </Screen>
    );
  }

  const total = survey.questions.length;
  const index = session.currentQuestionIndex;
  const isLastQuestion = index === total - 1;
  const currentValue = session.answers[currentQuestion.id] ?? null;
  const currentImageUri = session.imageAnswers[currentQuestion.id];
  const canProceed = !currentQuestion.required || isAnswerFilled(currentValue);

  const handleChange = (value: SurveyAnswerValue, imageUri?: string) => {
    dispatch(answerChanged({ questionId: currentQuestion.id, value, imageUri }));
  };

  const handleBack = () => {
    if (index === 0) {
      navigation.goBack();
      return;
    }
    dispatch(stepChanged(index - 1));
  };

  const handleNext = async () => {
    if (!canProceed) {
      show({ message: 'This question is required.', type: 'error' });
      return;
    }

    if (!isLastQuestion) {
      dispatch(stepChanged(index + 1));
      return;
    }

    const answers: SurveyAnswer[] = survey.questions.map(question => ({
      questionId: question.id,
      value: session.answers[question.id] ?? null,
      imageUri: session.imageAnswers[question.id],
    }));

    dispatch(submitStarted());
    try {
      const response = await submitSurvey.mutateAsync({ surveyId: survey.id, answers });
      dispatch(submitSucceeded({ rewardCoins: response.rewardCoins }));
      navigation.replace('SurveyComplete', { surveyId: survey.id, rewardCoins: response.rewardCoins });
    } catch (error) {
      dispatch(submitFailed());
      show({ message: getApiErrorMessage(error, 'Could not submit survey.'), type: 'error' });
    }
  };

  return (
    <Screen edges={['top', 'left', 'right', 'bottom']}>
      <View style={[styles.progressTrack, { backgroundColor: colors.surfaceVariant, borderRadius: radius.pill, marginTop: spacing.sm }]}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${((index + 1) / total) * 100}%`,
              backgroundColor: colors.primary,
              borderRadius: radius.pill,
            },
          ]}
        />
      </View>
      <Text style={[typography.caption, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
        Question {index + 1} of {total}
      </Text>

      <View style={{ flex: 1, marginTop: spacing.lg }}>
        <QuestionRenderer
          question={currentQuestion}
          value={currentValue}
          imageUri={currentImageUri}
          onChange={handleChange}
        />
      </View>

      <View style={styles.footerRow}>
        <View style={{ flex: 1, marginRight: spacing.sm }}>
          <Button label="Previous" onPress={handleBack} variant="outline" fullWidth />
        </View>
        <View style={{ flex: 1 }}>
          <Button
            label={isLastQuestion ? 'Submit' : 'Next'}
            onPress={handleNext}
            fullWidth
            loading={submitSurvey.isPending}
            disabled={!canProceed}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressTrack: {
    height: 6,
    width: '100%',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  footerRow: {
    flexDirection: 'row',
    paddingBottom: 8,
  },
});
