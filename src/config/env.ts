import Config from 'react-native-config';

/**
 * Typed wrapper around react-native-config so the rest of the app never
 * touches process.env / Config directly and always gets a defined value.
 * Values come from .env at build time (see .env.example for the template).
 */
export type AdProvider = 'admob' | 'unity' | 'applovin' | 'ironsource';

function required(key: string, value: string | undefined): string {
  if (!value) {
    if (__DEV__) {
      console.warn(`[env] Missing "${key}" in .env — using empty string placeholder.`);
    }
    return '';
  }
  return value;
}

export const env = {
  apiBaseUrl: required('API_BASE_URL', Config.API_BASE_URL),
  apiTimeoutMs: Number(Config.API_TIMEOUT_MS ?? 15000),

  googleWebClientId: required('GOOGLE_WEB_CLIENT_ID', Config.GOOGLE_WEB_CLIENT_ID),

  mapsApiKeyAndroid: required('MAPS_API_KEY_ANDROID', Config.MAPS_API_KEY_ANDROID),
  mapsApiKeyIos: required('MAPS_API_KEY_IOS', Config.MAPS_API_KEY_IOS),

  defaultAdProvider: (Config.DEFAULT_AD_PROVIDER as AdProvider) ?? 'admob',
  admob: {
    appIdAndroid: Config.ADMOB_APP_ID_ANDROID ?? '',
    appIdIos: Config.ADMOB_APP_ID_IOS ?? '',
    rewardedUnitIdAndroid: Config.ADMOB_REWARDED_UNIT_ID_ANDROID ?? '',
    rewardedUnitIdIos: Config.ADMOB_REWARDED_UNIT_ID_IOS ?? '',
    bannerUnitIdAndroid: Config.ADMOB_BANNER_UNIT_ID_ANDROID ?? '',
    bannerUnitIdIos: Config.ADMOB_BANNER_UNIT_ID_IOS ?? '',
  },

  sentryDsn: Config.SENTRY_DSN ?? '',
} as const;
