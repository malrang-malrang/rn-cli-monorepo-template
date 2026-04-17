import type { DefaultApiResponse } from './restapi/types';
import { ensureCoreRuntime } from '../core/runtime';
import type { CoreRequestConfig, RestApiMethod } from './restapi/types';

export interface AppApiOptions {
  headers?: Record<string, string>;
  query?: Record<string, unknown>;
  skipAuth?: boolean;
}

function toRequestConfig<TBody = unknown>(options?: AppApiOptions): CoreRequestConfig<TBody> | undefined {
  if (!options) {
    return undefined;
  }

  return {
    headers: options.headers,
    params: options.query,
    skipAuth: options.skipAuth,
  };
}

export async function appApi<TResponse, TBody = unknown>(
  method: RestApiMethod,
  endpoint: string,
  body?: TBody,
  options?: AppApiOptions,
): Promise<DefaultApiResponse<TResponse>> {
  const { client } = ensureCoreRuntime();
  const config = toRequestConfig<TBody>(options);

  switch (method) {
    case 'get': {
      const response = await client.get<DefaultApiResponse<TResponse>>(endpoint, config);
      return response.data;
    }
    case 'post': {
      const response = await client.post<DefaultApiResponse<TResponse>>(endpoint, body, config);
      return response.data;
    }
    case 'put': {
      const response = await client.put<DefaultApiResponse<TResponse>>(endpoint, body, config);
      return response.data;
    }
    case 'patch': {
      const response = await client.patch<DefaultApiResponse<TResponse>>(endpoint, body, config);
      return response.data;
    }
    case 'delete': {
      const response = await client.delete<DefaultApiResponse<TResponse>>(endpoint, config);
      return response.data;
    }
    default: {
      throw new Error(`Unsupported appApi method: ${String(method)}`);
    }
  }
}
