import type { AxiosError, AxiosInstance } from 'axios';

import { ensureCoreRuntime, setCoreRuntime } from './core/runtime';
import {
  runSessionExpiredHandler,
  setSessionExpiredHandler,
  type SessionExpiredHandler,
} from './core/sessionHandler';
import { installAuthRequestInterceptor } from './network/interceptors/authInterceptor';
import { installLoggingInterceptor } from './network/interceptors/loggingInterceptor';
import { installRefreshTokenInterceptor, type RefreshTokenResult } from './network/interceptors/refreshInterceptor';
import { createRestApiClient } from './network/restapi/restApiClient';
import type { CoreRequestConfig, DefaultApiResponse } from './network/restapi/types';
import { createAsyncStorageStore } from './storage/asyncStorageStore';
import { localStorage } from './storage/localStorage';

export interface CoreInitOptions {
  /** REST API 기본 주소입니다. 이 값이 없으면 appApi 호출은 동작하지 않습니다. */
  baseURL?: string;
  /** 액세스 토큰 만료 시 재발급에 사용할 엔드포인트입니다. 없으면 refresh 흐름은 비활성화됩니다. */
  refreshTokenEndpoint?: string;
  /** 모든 요청에 적용할 기본 timeout(ms) 값입니다. */
  timeout?: number;
  /** 쿠키 기반 인증이 필요한 서버인지 여부입니다. 보통 세션/쿠키를 쓸 때만 true가 의미 있습니다. */
  withCredentials?: boolean;
  /** 로컬 저장소 키 충돌을 피하기 위한 prefix 입니다. 예: `appName` */
  storagePrefix?: string;
  /** 개발 중 요청/응답 로그를 콘솔에 출력할지 여부입니다. */
  enableLogging?: boolean;
  auth?: {
    /** access token 을 저장할 로컬 스토리지 키입니다. 기본값은 `auth.accessToken` 입니다. */
    accessTokenKey?: string;
    /** refresh token 을 저장할 로컬 스토리지 키입니다. 기본값은 `auth.refreshToken` 입니다. */
    refreshTokenKey?: string;
    /** 어떤 에러를 access token 만료로 볼지 커스텀할 때 사용합니다. */
    isAccessTokenError?: (error: AxiosError) => boolean;
    /** 어떤 에러를 refresh token 만료로 볼지 커스텀할 때 사용합니다. */
    isRefreshTokenError?: (error: AxiosError) => boolean;
    /** refresh 실패 등으로 세션이 끊겼을 때 실행할 후처리입니다. 예: 로그아웃 화면 이동 */
    onSessionExpired?: SessionExpiredHandler;
    /** refresh 성공 직후 추가 작업이 필요할 때 실행할 후처리입니다. */
    onRefreshSuccess?: (tokens: RefreshTokenResult) => void | Promise<void>;
  };
}

const DEFAULT_AUTH_STORAGE_KEYS = {
  accessToken: 'auth.accessToken',
  refreshToken: 'auth.refreshToken',
} as const;

function isRefreshTokenRequest(endpoint: string | undefined, refreshTokenEndpoint: string | undefined): boolean {
  if (!endpoint || !refreshTokenEndpoint) {
    return false;
  }

  return endpoint === refreshTokenEndpoint;
}

function createRefreshTokenRequester(client: AxiosInstance, refreshTokenEndpoint: string): () => Promise<RefreshTokenResult> {
  return async () => {
    const response = await client.post<DefaultApiResponse<RefreshTokenResult>>(refreshTokenEndpoint);

    return response.data.data;
  };
}

export const appCore = {
  init(options: CoreInitOptions): void {
    setSessionExpiredHandler(options.auth?.onSessionExpired);

    const store = createAsyncStorageStore({
      prefix: options.storagePrefix,
    });

    if (!options.baseURL) {
      setCoreRuntime({
        client: createRestApiClient({
          baseURL: '',
          timeout: options.timeout,
          withCredentials: options.withCredentials,
        }).client,
        store,
      });
      return;
    }

    const accessTokenKey = options.auth?.accessTokenKey ?? DEFAULT_AUTH_STORAGE_KEYS.accessToken;
    const refreshTokenKey = options.auth?.refreshTokenKey ?? DEFAULT_AUTH_STORAGE_KEYS.refreshToken;

    const restApiClient = createRestApiClient({
      baseURL: options.baseURL,
      timeout: options.timeout,
      withCredentials: options.withCredentials,
    });

    installLoggingInterceptor(restApiClient.client, {
      enabled: options.enableLogging,
    });

    installAuthRequestInterceptor(restApiClient.client, {
      getAccessToken: () => store.getString(accessTokenKey),
      getRefreshToken: () => store.getString(refreshTokenKey),
      shouldUseRefreshToken: (config: CoreRequestConfig) => isRefreshTokenRequest(config.url, options.refreshTokenEndpoint),
    });

    if (options.refreshTokenEndpoint) {
      installRefreshTokenInterceptor(restApiClient.client, {
        tokenStore: {
          getRefreshToken: () => store.getString(refreshTokenKey),
          setAccessToken: token => store.setString(accessTokenKey, token),
          setRefreshToken: token => store.setString(refreshTokenKey, token),
          clear: async () => {
            await Promise.all([store.remove(accessTokenKey), store.remove(refreshTokenKey)]);
          },
        },
        refreshTokens: createRefreshTokenRequester(restApiClient.client, options.refreshTokenEndpoint),
        isAccessTokenError: options.auth?.isAccessTokenError,
        isRefreshTokenError: options.auth?.isRefreshTokenError,
        onRefreshSuccess: options.auth?.onRefreshSuccess,
        onSessionExpired: runSessionExpiredHandler,
      });
    }

    setCoreRuntime({
      client: restApiClient.client,
      store,
    });
  },
};

export function updateSessionExpiredHandler(
  handler: SessionExpiredHandler,
): void {
  setSessionExpiredHandler(handler);
}

export function getAppApiClient(): AxiosInstance {
  return ensureCoreRuntime().client;
}
export { localStorage };
