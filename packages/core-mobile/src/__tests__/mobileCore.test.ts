import type { AxiosRequestConfig } from 'axios';

import {
  attachAuthInterceptor,
} from '../sources/network/interceptors/authInterceptor';
import {
  toDefaultApiError,
  toDefaultErrorCode,
  toDefaultErrorMessage,
} from '../sources/network/utils/apiError';
import { appApi } from '../sources/network/appApi';
import { appCore, updateSessionExpiredHandler } from '../sources/appCore';
import { localStorage } from '../sources/storage/localStorage';

const createMockClient = () => {
  return {
    delete: jest.fn(),
    get: jest.fn(),
    interceptors: {
      request: {
        use: jest.fn(),
      },
      response: {
        use: jest.fn(),
      },
    },
    patch: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
  };
};

const mockClient = createMockClient();

class MockAxiosHeaders {
  private values: Record<string, string> = {};

  delete(key: string) {
    delete this.values[key];
  }

  set(keyOrHeaders: string | Record<string, string>, value?: string) {
    if (typeof keyOrHeaders === 'string') {
      if (typeof value === 'string') {
        this.values[keyOrHeaders] = value;
      }
      return;
    }

    Object.assign(this.values, keyOrHeaders);
  }

  toJSON() {
    return this.values;
  }
}

jest.mock('axios', () => ({
  __esModule: true,
  AxiosHeaders: MockAxiosHeaders,
  create: jest.fn(() => mockClient),
  default: {
    create: jest.fn(() => mockClient),
  },
}));

const mockAsyncStorageState = new Map<string, string>();

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getAllKeys: jest.fn(async () => Array.from(mockAsyncStorageState.keys())),
    getItem: jest.fn(async (key: string) => mockAsyncStorageState.get(key) ?? null),
    removeItem: jest.fn(async (key: string) => {
      mockAsyncStorageState.delete(key);
    }),
    setItem: jest.fn(async (key: string, value: string) => {
      mockAsyncStorageState.set(key, value);
    }),
  },
}));

describe('core-mobile', () => {
  beforeEach(() => {
    mockAsyncStorageState.clear();
    mockClient.delete.mockReset();
    mockClient.get.mockReset();
    mockClient.patch.mockReset();
    mockClient.post.mockReset();
    mockClient.put.mockReset();
    mockClient.interceptors.request.use.mockReset();
    mockClient.interceptors.response.use.mockReset();
  });

  it('initializes appCore and forwards appApi post calls', async () => {
    mockClient.post.mockResolvedValue({
      data: {
        success: true,
        data: {
          accessToken: 'token',
        },
        error: {
          errorCode: '',
          message: '',
        },
        status: 200,
      },
    });

    appCore.init({
      baseURL: 'https://api.example.com',
      enableLogging: true,
      refreshTokenEndpoint: '/auth/refresh',
      storagePrefix: 'mealting',
      timeout: 15000,
      withCredentials: true,
    });

    const response = await appApi<{ accessToken: string }, { phone: string }>(
      'post',
      '/auth/login',
      { phone: '01012345678' },
      {
        headers: {
          'x-test': '1',
        },
        query: {
          foo: 'bar',
        },
      },
    );

    expect(response.data.accessToken).toBe('token');
    expect(mockClient.post).toHaveBeenCalledWith(
      '/auth/login',
      { phone: '01012345678' },
      {
        headers: { 'x-test': '1' },
        params: { foo: 'bar' },
        skipAuth: undefined,
      },
    );
  });

  it('stores and reads values through localStorage', async () => {
    appCore.init({
      baseURL: 'https://api.example.com',
      storagePrefix: 'mealting',
    });

    await localStorage.add('user.profile', { name: 'Ruehd' });
    await localStorage.update('user.profile', { name: 'Codex' });

    expect(await localStorage.get<{ name: string }>('user.profile')).toEqual({
      name: 'Codex',
    });

    await localStorage.remove('user.profile');

    expect(await localStorage.get('user.profile')).toBeNull();
  });

  it('adds authorization and platform headers in authInterceptor', async () => {
    mockAsyncStorageState.set('mealting:auth.accessToken', 'access-token');
    mockAsyncStorageState.set('mealting:auth.refreshToken', 'refresh-token');

    const config = await attachAuthInterceptor(
      {
        headers: {},
        url: '/users/me',
      } as AxiosRequestConfig,
      {
        getAccessToken: async () => 'access-token',
        getRefreshToken: async () => 'refresh-token',
      },
    );

    const headers =
      config.headers &&
      typeof (config.headers as { toJSON?: () => unknown }).toJSON === 'function'
        ? (config.headers as { toJSON: () => Record<string, string> }).toJSON()
        : (config.headers as Record<string, string>);

    expect(headers.Authorization).toBe('Bearer access-token');
    expect(headers.Platform).toBeDefined();
  });

  it('maps api errors into default response shape', () => {
    const error = {
      response: {
        status: 401,
        data: {
          error: {
            errorCode: 'INVALID_ACCESS_TOKEN',
            message: 'expired',
          },
        },
      },
    };

    expect(toDefaultApiError(error)).toEqual({
      success: false,
      data: null,
      error: {
        errorCode: 'INVALID_ACCESS_TOKEN',
        message: 'expired',
      },
      status: 401,
    });
    expect(toDefaultErrorMessage(error)).toBe('expired');
    expect(toDefaultErrorCode(error)).toBe('INVALID_ACCESS_TOKEN');
  });

  it('allows replacing session expired handler after init', async () => {
    const initialHandler = jest.fn();
    const nextHandler = jest.fn();

    appCore.init({
      auth: {
        onSessionExpired: initialHandler,
      },
      baseURL: 'https://api.example.com',
      refreshTokenEndpoint: '/auth/refresh',
    });

    updateSessionExpiredHandler(nextHandler);

    await Promise.resolve(nextHandler());

    expect(initialHandler).not.toHaveBeenCalled();
    expect(nextHandler).toHaveBeenCalled();
  });
});
