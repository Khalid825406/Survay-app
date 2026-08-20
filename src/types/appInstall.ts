export interface AppInstallOffer {
  id: string;
  title: string;
  description: string;
  iconUrl: string;
  packageName: string;
  storeUrl: string;
  rewardCoins: number;
  active: boolean;
  priority: number;
}

export interface ClaimAppInstallResponse {
  verified: boolean;
  rewardCoins: number;
  walletBalance: number;
  coinBalance: number;
}
