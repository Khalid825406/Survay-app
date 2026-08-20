import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { surveyApi } from '@services/api';
import { SurveyListParams, SubmitSurveyRequest } from '@/types';
import { useAppDispatch } from '@redux/hooks';
import { walletCreditApplied } from '@redux/slices/walletSlice';

export function useSurveyList(params: SurveyListParams = {}) {
  return useQuery({
    queryKey: queryKeys.surveys(params),
    queryFn: () => surveyApi.list(params),
  });
}

export function useSurveyDetail(surveyId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.surveyDetail(surveyId ?? ''),
    queryFn: () => surveyApi.detail(surveyId as string),
    enabled: !!surveyId,
  });
}

export function useSubmitSurvey() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SubmitSurveyRequest) => surveyApi.submit(payload),
    onSuccess: response => {
      dispatch(walletCreditApplied({ coins: response.rewardCoins }));
      queryClient.invalidateQueries({ queryKey: queryKeys.surveys() });
    },
  });
}
