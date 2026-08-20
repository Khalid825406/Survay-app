import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { appInstallApi } from '@services/api';
import { useAppDispatch } from '@redux/hooks';
import { walletCreditApplied } from '@redux/slices/walletSlice';

export function useAppInstallOffers() {
  return useQuery({
    queryKey: queryKeys.appInstallOffers(),
    queryFn: () => appInstallApi.list(),
  });
}

export function useClaimAppInstall() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (offerId: string) => appInstallApi.claim(offerId),
    onSuccess: response => {
      if (response.rewardCoins > 0) {
        dispatch(walletCreditApplied({ coins: response.rewardCoins }));
        queryClient.invalidateQueries({ queryKey: queryKeys.rewardHistory() });
      }
    },
  });
}
