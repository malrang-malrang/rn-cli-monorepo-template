import type { AxiosInstance, AxiosRequestConfig } from 'axios';

export interface CoreRequestMetadata {
  startTime?: number;
}

export interface CoreRequestConfig<D = unknown> extends AxiosRequestConfig<D> {
  skipAuth?: boolean;
  _retry?: boolean;
  metadata?: CoreRequestMetadata;
}

export type RestApiMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';

export interface RestApiClient {
  client: AxiosInstance;
  get<TResponse>(url: string, config?: CoreRequestConfig): Promise<DefaultApiResponse<TResponse>>;
  post<TResponse, TBody = unknown>(url: string, body?: TBody, config?: CoreRequestConfig<TBody>): Promise<DefaultApiResponse<TResponse>>;
  put<TResponse, TBody = unknown>(url: string, body?: TBody, config?: CoreRequestConfig<TBody>): Promise<DefaultApiResponse<TResponse>>;
  patch<TResponse, TBody = unknown>(url: string, body?: TBody, config?: CoreRequestConfig<TBody>): Promise<DefaultApiResponse<TResponse>>;
  del<TResponse>(url: string, config?: CoreRequestConfig): Promise<DefaultApiResponse<TResponse>>;
}

export interface DefaultErrorResponse {
  errorCode: string;
  message: string;
}

export interface DefaultApiResponse<Data, Error = DefaultErrorResponse> {
  success: boolean;
  data: Data;
  error: Error;
  status: number;
}
