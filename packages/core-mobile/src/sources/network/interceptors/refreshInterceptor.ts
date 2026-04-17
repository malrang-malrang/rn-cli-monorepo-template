import { AxiosError } from 'axios';

import { toDefaultApiError } from '../utils/apiError';
import type { CoreRequestConfig } from '../restapi/types';

export interface RefreshTokenResult {
  accessToken?: string | null;
  refreshToken?: string | null;
}

export interface RefreshTokenStore {
  getRefreshToken(): Promise<string | null>;
  setAccessToken(token: string): Promise<void>;
  setRefreshToken(token: string): Promise<void>;
  clear(): Promise<void>;
}

export interface InstallRefreshInterceptorOptions {
  tokenStore: RefreshTokenStore;
  refreshTokens: () => Promise<RefreshTokenResult>;
  isAccessTokenError?: (error: AxiosError) => boolean;
  isRefreshTokenError?: (error: AxiosError) => boolean;
  onSessionExpired?: () => void | Promise<void>;
  onRefreshSuccess?: (tokens: RefreshTokenResult) => void | Promise<void>;
}

function toHeaderRecord(
  headers: CoreRequestConfig['headers'],
): Record<string, string> {
  if (!headers) {
    return {};
  }

  if (
    typeof headers === 'object' &&
    'toJSON' in headers &&
    typeof (headers as { toJSON?: () => unknown }).toJSON === 'function'
  ) {
    return {
      ...((headers as { toJSON: () => Record<string, string> }).toJSON() ?? {}),
    };
  }

  return { ...(headers as Record<string, string>) };
}

function defaultIsAccessTokenError(error: AxiosError): boolean {
  const mapped = toDefaultApiError(error);
  return mapped.status === 401 && mapped.error.errorCode === 'INVALID_ACCESS_TOKEN';
}

function defaultIsRefreshTokenError(error: AxiosError): boolean {
  const mapped = toDefaultApiError(error);
  return mapped.status === 401 && mapped.error.errorCode === 'INVALID_REFRESH_TOKEN';
}

export function installRefreshTokenInterceptor(
  client: {
    request: (config: CoreRequestConfig) => Promise<unknown>;
    interceptors: { response: { use: Function } };
  },
  options: InstallRefreshInterceptorOptions,
): void {
  const isAccessTokenError = options.isAccessTokenError ?? defaultIsAccessTokenError;
  const isRefreshTokenError = options.isRefreshTokenError ?? defaultIsRefreshTokenError;

  let refreshPromise: Promise<RefreshTokenResult> | null = null;

  async function ensureRefreshed(): Promise<RefreshTokenResult> {
    if (refreshPromise) {
      return refreshPromise;
    }

    const refreshToken = await options.tokenStore.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token');
    }

    refreshPromise = options
      .refreshTokens()
      .then(async tokens => {
        if (tokens.accessToken) {
          await options.tokenStore.setAccessToken(tokens.accessToken);
        }

        if (tokens.refreshToken) {
          await options.tokenStore.setRefreshToken(tokens.refreshToken);
        }

        await options.onRefreshSuccess?.(tokens);
        return tokens;
      })
      .catch(async error => {
        await options.tokenStore.clear();
        await options.onSessionExpired?.();
        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });

    return refreshPromise;
  }

  client.interceptors.response.use(
    (response: unknown) => response,
    async (error: AxiosError) => {
      const original = error.config as CoreRequestConfig | undefined;

      if (!original || original.skipAuth || original._retry) {
        if (isRefreshTokenError(error)) {
          await options.tokenStore.clear();
          await options.onSessionExpired?.();
        }

        return Promise.reject(error);
      }

      if (!isAccessTokenError(error)) {
        if (isRefreshTokenError(error)) {
          await options.tokenStore.clear();
          await options.onSessionExpired?.();
        }

        return Promise.reject(error);
      }

      try {
        original._retry = true;
        const tokens = await ensureRefreshed();

        if (tokens.accessToken) {
          const headers = toHeaderRecord(original.headers);
          headers.Authorization = `Bearer ${tokens.accessToken}`;
          original.headers = headers;
        }

        return client.request(original);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    },
  );
}
