import { createMMKV } from 'react-native-mmkv';

/**
 * General-purpose key/value store (theme, onboarding flags, non-sensitive cache).
 * Auth tokens do NOT live here — see storage/secureStorage.ts (Keychain-backed).
 */
export const storage = createMMKV({ id: 'survey-rewards-app-storage' });

export const StorageKeys = {
  themeMode: 'app.themeMode',
  onboardingCompleted: 'app.onboardingCompleted',
  languageCode: 'app.languageCode',
  lastSurveyDraftPrefix: 'survey.draft.',
} as const;

export function getBoolean(key: string, fallback = false): boolean {
  const value = storage.getBoolean(key);
  return value === undefined ? fallback : value;
}

export function getString(key: string, fallback = ''): string {
  const value = storage.getString(key);
  return value === undefined ? fallback : value;
}

export function getJSON<T>(key: string, fallback: T): T {
  const raw = storage.getString(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setJSON<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}
