import * as Keychain from 'react-native-keychain';

/**
 * JWT access/refresh tokens live in the OS keychain (Keychain on iOS,
 * EncryptedSharedPreferences/Keystore-backed on Android) — never in MMKV
 * or AsyncStorage, which are not designed to hold secrets.
 */
const SERVICE = 'survey-rewards-app.auth';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Keychain.setGenericPassword('authTokens', JSON.stringify(tokens), {
    service: SERVICE,
  });
}

export async function getTokens(): Promise<AuthTokens | null> {
  const result = await Keychain.getGenericPassword({ service: SERVICE });
  if (!result) return null;
  try {
    return JSON.parse(result.password) as AuthTokens;
  } catch {
    return null;
  }
}

export async function clearTokens(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}
