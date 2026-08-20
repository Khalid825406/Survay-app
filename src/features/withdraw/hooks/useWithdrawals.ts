import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { withdrawalApi } from '@services/api';
import { CreateWithdrawalRequest } from '@/types';
import { useAppDispatch } from '@redux/hooks';
import { walletCreditApplied } from '@redux/slices/walletSlice';

export function useWithdrawals() {
  return useQuery({
    queryKey: queryKeys.withdrawals(),
    queryFn: () => withdrawalApi.list(),
  });
}

export function useCreateWithdrawal() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateWithdrawalRequest) => withdrawalApi.create(payload),
    onSuccess: request => {
      dispatch(walletCreditApplied({ coins: 0, amount: -request.amount }));
      queryClient.invalidateQueries({ queryKey: queryKeys.withdrawals() });
    },
  });
}
