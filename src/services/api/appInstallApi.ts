import { apiClient } from './client';
import { endpoints } from './endpoints';
import { AppInstallOffer, ClaimAppInstallResponse } from '@/types';

export const appInstallApi = {
  list: (): Promise<AppInstallOffer[]> =>
    apiClient.get<AppInstallOffer[]>(endpoints.appInstall.list).then(res => res.data),

  claim: (offerId: string): Promise<ClaimAppInstallResponse> =>
    apiClient.post<ClaimAppInstallResponse>(endpoints.appInstall.claim(offerId)).then(res => res.data),
};
