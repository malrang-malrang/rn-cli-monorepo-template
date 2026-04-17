import { Platform } from 'react-native';

import type { CoreRequestConfig } from '../restapi/types';

export interface AuthTokenReader {
  getAccessToken(): Promise<string | null>;
  getRefreshToken(): Promise<string | null>;
}

export interface AttachAuthInterceptorOptions {
  getAccessToken: AuthTokenReader['getAccessToken'];
  getRefreshToken?: AuthTokenReader['getRefreshToken'];
  shouldUseRefreshToken?: (config: CoreRequestConfig) => boolean;
  platformHeaderName?: string;
  authHeaderName?: string;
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

export function attachAuthInterceptor(
  config: CoreRequestConfig,
  options: AttachAuthInterceptorOptions,
): CoreRequestConfig | Promise<CoreRequestConfig> {
  return Promise.resolve().then(async () => {
    if (config.skipAuth) {
      return config;
    }

    const headers = toHeaderRecord(config.headers);
    const useRefreshToken = options.shouldUseRefreshToken?.(config) ?? false;
    const bearer = useRefreshToken
      ? await options.getRefreshToken?.()
      : await options.getAccessToken();

    const platformHeaderName = options.platformHeaderName ?? 'Platform';
    const authHeaderName = options.authHeaderName ?? 'Authorization';

    headers[platformHeaderName] = Platform.OS;

    if (bearer) {
      headers[authHeaderName] = `Bearer ${bearer}`;
    } else {
      delete headers[authHeaderName];
    }

    return {
      ...config,
      headers,
    };
  });
}

export function installAuthRequestInterceptor(
  client: { interceptors: { request: { use: Function } } },
  options: AttachAuthInterceptorOptions,
): void {
  client.interceptors.request.use(
    (config: CoreRequestConfig) => attachAuthInterceptor(config, options),
    (error: unknown) => Promise.reject(error),
  );
}
