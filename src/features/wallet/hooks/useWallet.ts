import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { walletApi, rewardApi } from '@services/api';
import { useAppDispatch } from '@redux/hooks';
import { walletSummarySet } from '@redux/slices/walletSlice';

export function useWalletSummary() {
  const dispatch = useAppDispatch();
  const query = useQuery({
    queryKey: queryKeys.walletSummary(),
    queryFn: () => walletApi.getSummary(),
  });

  useEffect(() => {
    if (query.data) dispatch(walletSummarySet(query.data));
  }, [query.data, dispatch]);

  return query;
}

export function useWalletTransactions() {
  return useQuery({
    queryKey: queryKeys.walletTransactions(),
    queryFn: () => walletApi.getTransactions(),
  });
}

export function useRewardHistory() {
  return useQuery({
    queryKey: queryKeys.rewardHistory(),
    queryFn: () => rewardApi.getHistory(),
  });
}
