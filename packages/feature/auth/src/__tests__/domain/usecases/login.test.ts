import { createLoginUseCase } from '../../../domain/usecases/login';

describe('createLoginUseCase', () => {
  it('delegates login to the auth repository', async () => {
    const authRepository = {
      autoLogin: jest.fn(),
      login: jest.fn(async () => ({
        accessToken: 'new-access-token',
        refreshToken: 'new-refresh-token',
      })),
    };

    const login = createLoginUseCase({
      authRepository,
    });

    const result = await login({
      socialType: 'kakao',
      token: 'kakao-token',
    });

    expect(authRepository.login).toHaveBeenCalledWith({
      socialType: 'kakao',
      token: 'kakao-token',
    });
    expect(result).toEqual({
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    });
  });
});
