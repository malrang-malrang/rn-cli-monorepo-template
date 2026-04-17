import axios from 'axios';

import type { DefaultApiResponse } from './types';
import type { RestApiClient, CoreRequestConfig } from './types';

export const DEFAULT_REST_API_TIMEOUT_MS = 20_000;

export interface CreateRestApiClientOptions {
  baseURL: string;
  timeout?: number;
  withCredentials?: boolean;
}

export function createRestApiClient({
  baseURL,
  timeout = DEFAULT_REST_API_TIMEOUT_MS,
  withCredentials = true,
}: CreateRestApiClientOptions): RestApiClient {
  const client = axios.create({
    baseURL,
    timeout,
    withCredentials,
  });

  return {
    client,
    async get<TResponse>(url: string, config?: CoreRequestConfig): Promise<DefaultApiResponse<TResponse>> {
      const response = await client.get<DefaultApiResponse<TResponse>>(url, config);
      return response.data;
    },
    async post<TResponse, TBody = unknown>(url: string, body?: TBody, config?: CoreRequestConfig<TBody>): Promise<DefaultApiResponse<TResponse>> {
      const response = await client.post<DefaultApiResponse<TResponse>>(url, body, config);
      return response.data;
    },
    async put<TResponse, TBody = unknown>(url: string, body?: TBody, config?: CoreRequestConfig<TBody>): Promise<DefaultApiResponse<TResponse>> {
      const response = await client.put<DefaultApiResponse<TResponse>>(url, body, config);
      return response.data;
    },
    async patch<TResponse, TBody = unknown>(url: string, body?: TBody, config?: CoreRequestConfig<TBody>): Promise<DefaultApiResponse<TResponse>> {
      const response = await client.patch<DefaultApiResponse<TResponse>>(url, body, config);
      return response.data;
    },
    async del<TResponse>(url: string, config?: CoreRequestConfig): Promise<DefaultApiResponse<TResponse>> {
      const response = await client.delete<DefaultApiResponse<TResponse>>(url, config);
      return response.data;
    },
  };
}
