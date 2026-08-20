import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { env } from '@config/env';
import { clearTokens, getTokens, saveTokens } from '@storage/secureStorage';
import { authEvents } from './authEvents';
import { endpoints } from './endpoints';
import { AuthTokensResponse } from '@/types';

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retryCount?: number;
  _retriedAfterRefresh?: boolean;
}

const MAX_NETWORK_RETRIES = 2;
const RETRY_DELAY_MS = 800;

export const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
  headers: { 'Content-Type': 'application/json' },
});

// A second, header-less instance to call /auth/refresh without recursing
// through the request interceptor that attaches the (expired) access token.
const refreshClient: AxiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
});

apiClient.interceptors.request.use(async config => {
  const tokens = await getTokens();
  if (tokens?.accessToken) {
    config.headers.set('Authorization', `Bearer ${tokens.accessToken}`);
  }
  return config;
});

let refreshPromise: Promise<AuthTokensResponse> | null = null;

async function refreshAccessToken(): Promise<AuthTokensResponse> {
  const tokens = await getTokens();
  if (!tokens?.refreshToken) {
    throw new Error('No refresh token available');
  }
  const { data } = await refreshClient.post<AuthTokensResponse>(endpoints.auth.refresh, {
    refreshToken: tokens.refreshToken,
  });
  await saveTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data;
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function isNetworkOrServerError(error: AxiosError): boolean {
  return !error.response || error.response.status >= 500;
}

apiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const config = error.config as RetryableRequestConfig | undefined;
    if (!config) return Promise.reject(error);

    // 401 -> refresh once, then retry the original request.
    if (error.response?.status === 401 && !config._retriedAfterRefresh) {
      config._retriedAfterRefresh = true;
      try {
        refreshPromise = refreshPromise ?? refreshAccessToken();
        const tokens = await refreshPromise;
        refreshPromise = null;
        config.headers.set('Authorization', `Bearer ${tokens.accessToken}`);
        return apiClient(config);
      } catch (refreshError) {
        refreshPromise = null;
        await clearTokens();
        authEvents.emitSessionExpired();
        return Promise.reject(refreshError);
      }
    }

    // Transient network/5xx errors -> limited exponential-backoff retry.
    if (isNetworkOrServerError(error)) {
      config._retryCount = (config._retryCount ?? 0) + 1;
      if (config._retryCount <= MAX_NETWORK_RETRIES) {
        await delay(RETRY_DELAY_MS * config._retryCount);
        return apiClient(config);
      }
    }

    return Promise.reject(error);
  },
);
