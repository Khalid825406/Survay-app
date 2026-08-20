import { apiClient } from './client';
import { endpoints } from './endpoints';
import {
  AdAnalyticsPayload,
  AdConfigResponse,
  CustomVideoAd,
  VerifyCustomAdCompletionRequest,
  VerifyCustomAdCompletionResponse,
} from '@/types';

export const advertisementApi = {
  /** Backend decides whether a third-party rewarded ad should be attempted right now. */
  getAdConfig: (): Promise<AdConfigResponse> =>
    apiClient.get<AdConfigResponse>(endpoints.advertisement.config).then(res => res.data),

  getCustomVideoAds: (): Promise<CustomVideoAd[]> =>
    apiClient.get<CustomVideoAd[]>(endpoints.advertisement.customList).then(res => res.data),

  verifyCustomAdCompletion: (
    payload: VerifyCustomAdCompletionRequest,
  ): Promise<VerifyCustomAdCompletionResponse> =>
    apiClient
      .post<VerifyCustomAdCompletionResponse>(
        endpoints.advertisement.verifyCompletion(payload.adId),
        payload,
      )
      .then(res => res.data),

  trackEvent: (payload: AdAnalyticsPayload): Promise<void> =>
    apiClient.post(endpoints.advertisement.analytics, payload).then(() => undefined),
};
