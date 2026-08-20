export const endpoints = {
  auth: {
    firebase: '/auth/firebase',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
  },
  profile: {
    me: '/profile/me',
    update: '/profile/me',
    notificationPreferences: '/profile/notification-preferences',
  },
  survey: {
    list: '/surveys',
    detail: (id: string) => `/surveys/${id}`,
    submit: (id: string) => `/surveys/${id}/submit`,
  },
  wallet: {
    summary: '/wallet/summary',
    transactions: '/wallet/transactions',
  },
  reward: {
    history: '/rewards/history',
  },
  leaderboard: {
    list: '/leaderboard',
  },
  app: {
    version: '/app/version',
  },
  withdrawal: {
    create: '/withdrawals',
    list: '/withdrawals',
  },
  advertisement: {
    config: '/ads/config',
    customList: '/ads/custom',
    verifyCompletion: (id: string) => `/ads/custom/${id}/verify`,
    analytics: '/ads/analytics',
  },
  appInstall: {
    list: '/app-installs',
    claim: (id: string) => `/app-installs/${id}/claim`,
  },
  banner: {
    list: '/banners',
  },
  notification: {
    list: '/notifications',
    markRead: (id: string) => `/notifications/${id}/read`,
    registerToken: '/notifications/fcm-token',
  },
} as const;
