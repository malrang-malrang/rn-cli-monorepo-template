import { Platform } from 'react-native';

import type { CoreRequestConfig } from '../restapi/types';

function nowMs(): number {
  const perf = (globalThis as { performance?: { now?: () => number } }).performance;
  return typeof perf?.now === 'function' ? perf.now() : Date.now();
}

function parseBody(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function getHeaders(headers: unknown): unknown {
  if (
    typeof headers === 'object' &&
    headers !== null &&
    'toJSON' in headers &&
    typeof (headers as { toJSON?: () => unknown }).toJSON === 'function'
  ) {
    return (headers as { toJSON: () => unknown }).toJSON();
  }

  return headers;
}

export interface InstallLoggingInterceptorOptions {
  enabled?: boolean;
}

export function installLoggingInterceptor(
  client: {
    interceptors: {
      request: { use: Function };
      response: { use: Function };
    };
  },
  options: InstallLoggingInterceptorOptions = {},
): void {
  const enabled = options.enabled ?? __DEV__;

  client.interceptors.request.use(
    (config: CoreRequestConfig) => {
      if (!enabled) {
        return config;
      }

      return {
        ...config,
        metadata: {
          ...config.metadata,
          startTime: nowMs(),
        },
      };
    },
    (error: unknown) => Promise.reject(error),
  );

  client.interceptors.response.use(
    (response: {
      config: CoreRequestConfig;
      data: unknown;
      status: number;
    }) => {
      if (!enabled) {
        return response;
      }

      const method = response.config.method?.toUpperCase() ?? 'METHOD';
      const url = `${response.config.baseURL ?? ''}${response.config.url ?? ''}`;
      const start = response.config.metadata?.startTime;
      const durationMs =
        typeof start === 'number' ? nowMs() - start : undefined;

      console.log('--------------------------------------------------');
      console.log(
        `[${Platform.OS.toUpperCase()}] ${method} ${url} (${response.status})` +
          (durationMs != null ? ` ${durationMs.toFixed(1)}ms` : ''),
      );
      console.log(
        '[Request Headers]',
        JSON.stringify(getHeaders(response.config.headers), null, 2),
      );
      console.log(
        '[Request Body]',
        JSON.stringify(parseBody(response.config.data), null, 2),
      );
      console.log('[Response]', JSON.stringify(response.data, null, 2));
      console.log('--------------------------------------------------');

      return response;
    },
    (error: {
      config?: CoreRequestConfig;
      message?: string;
      response?: { data?: unknown; status?: number };
    }) => {
      if (enabled) {
        const method = error.config?.method?.toUpperCase() ?? 'METHOD';
        const url = `${error.config?.baseURL ?? ''}${error.config?.url ?? ''}`;
        const start = error.config?.metadata?.startTime;
        const durationMs =
          typeof start === 'number' ? nowMs() - start : undefined;

        console.warn('--------------------------------------------------');
        console.warn(
          `[${Platform.OS.toUpperCase()}] ${method} ${url} ❌ (${error.response?.status ?? 'NO_STATUS'})` +
            (durationMs != null ? ` ${durationMs.toFixed(1)}ms` : ''),
        );
        console.warn(
          '[Request Headers]',
          JSON.stringify(getHeaders(error.config?.headers), null, 2),
        );
        console.warn(
          '[Request Body]',
          JSON.stringify(parseBody(error.config?.data), null, 2),
        );
        console.warn(
          '[Error Response]',
          JSON.stringify(error.response?.data, null, 2),
        );
        console.warn('[Message]', error.message);
        console.warn('--------------------------------------------------');
      }

      return Promise.reject(error);
    },
  );
}
