import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { advertisementApi } from '@services/api';
import { AdConfigResponse, CustomVideoAd } from '@/types';

export function useAdConfig() {
  return useQuery({
    queryKey: queryKeys.adConfig(),
    queryFn: (): Promise<AdConfigResponse> => advertisementApi.getAdConfig(),
  });
}

export function useCustomVideoAds() {
  return useQuery({
    queryKey: queryKeys.customAds(),
    queryFn: (): Promise<CustomVideoAd[]> => advertisementApi.getCustomVideoAds(),
  });
}
