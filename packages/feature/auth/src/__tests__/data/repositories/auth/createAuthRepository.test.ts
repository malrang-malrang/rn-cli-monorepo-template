import { appApi, localStorage } from '@workspace/core-mobile';

import { createAuthRepository } from '../../../../data/repositories/auth/createAuthRepository';

jest.mock('@workspace/core-mobile', () => ({
  appApi: jest.fn(),
  localStorage: {
    add: jest.fn(),
    get: jest.fn(),
  },
}));

describe('createAuthRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('stores tokens through core-mobile localStorage when login succeeds', async () => {
    (appApi as jest.Mock).mockResolvedValue({
      data: {
        accessToken: 'new-access-token',
        refreshToken: 'new-refresh-token',
      },
      error: {
        errorCode: '',
        message: '',
      },
      status: 200,
      success: true,
    });

    const authRepository = createAuthRepository();
    const result = await authRepository.login({
      socialType: 'google',
      token: 'google-oauth-token',
    });

    expect(appApi).toHaveBeenCalledWith(
      'post',
      'example',
      {
        socialType: 'google',
        token: 'google-oauth-token',
      },
      {
        skipAuth: true,
      },
    );
    expect(localStorage.add).toHaveBeenCalledWith(
      'auth.accessToken',
      'new-access-token',
    );
    expect(localStorage.add).toHaveBeenCalledWith(
      'auth.refreshToken',
      'new-refresh-token',
    );
    expect(result).toEqual({
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    });
  });

  it('returns stored tokens for auto login when access token exists', async () => {
    (localStorage.get as jest.Mock)
      .mockResolvedValueOnce('stored-access-token')
      .mockResolvedValueOnce('stored-refresh-token');

    const authRepository = createAuthRepository();
    const result = await authRepository.autoLogin();

    expect(localStorage.get).toHaveBeenCalledWith('auth.accessToken');
    expect(localStorage.get).toHaveBeenCalledWith('auth.refreshToken');
    expect(result).toEqual({
      accessToken: 'stored-access-token',
      refreshToken: 'stored-refresh-token',
    });
  });
});
