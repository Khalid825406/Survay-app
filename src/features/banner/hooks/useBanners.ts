import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@services/queryClient';
import { bannerApi } from '@services/api';
import { BannerPlacement } from '@/types';

export function useBanners(placement: BannerPlacement) {
  return useQuery({
    queryKey: queryKeys.banners(placement),
    queryFn: () => bannerApi.list(placement),
  });
}
