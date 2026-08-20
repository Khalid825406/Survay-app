import { AdProvider } from '@config/env';

/** Backend-driven decision on which rewarded-ad source to show right now. */
export interface AdConfigResponse {
  thirdPartyAvailable: boolean;
  provider: AdProvider | null;
  rewardedUnitId: string | null;
}

export interface CustomVideoAd {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  rewardCoins: number;
  durationSeconds: number;
  active: boolean;
  priority: number;
}

export interface VerifyCustomAdCompletionRequest {
  adId: string;
  watchedSeconds: number;
}

export interface VerifyCustomAdCompletionResponse {
  verified: boolean;
  rewardCoins: number;
  walletBalance: number;
  coinBalance: number;
}

export type AdAnalyticsEvent =
  | 'impression'
  | 'view'
  | 'start'
  | 'completion'
  | 'click'
  | 'reward_given';

export interface AdAnalyticsPayload {
  source: 'third_party' | 'custom';
  provider?: AdProvider;
  adId?: string;
  event: AdAnalyticsEvent;
  watchTimeSeconds?: number;
}

export type BannerPlacement = 'home' | 'survey' | 'wallet' | 'offer';

export interface Banner {
  id: string;
  placement: BannerPlacement;
  imageUrl: string;
  redirectUrl: string | null;
  priority: number;
  active: boolean;
  startDate: string;
  endDate: string;
}
