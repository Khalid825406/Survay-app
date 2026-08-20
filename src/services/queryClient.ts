import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 2,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 0,
    },
  },
});

export const queryKeys = {
  surveys: (params?: unknown) => ['surveys', params] as const,
  surveyDetail: (id: string) => ['surveys', id] as const,
  walletSummary: () => ['wallet', 'summary'] as const,
  walletTransactions: (params?: unknown) => ['wallet', 'transactions', params] as const,
  rewardHistory: (params?: unknown) => ['rewards', 'history', params] as const,
  withdrawals: (params?: unknown) => ['withdrawals', params] as const,
  adConfig: () => ['ads', 'config'] as const,
  customAds: () => ['ads', 'custom'] as const,
  banners: (placement: string) => ['banners', placement] as const,
  notifications: (params?: unknown) => ['notifications', params] as const,
  profile: () => ['profile', 'me'] as const,
  notificationPreferences: () => ['profile', 'notification-preferences'] as const,
  leaderboard: (period: string) => ['leaderboard', period] as const,
  appInstallOffers: () => ['app-installs'] as const,
};
