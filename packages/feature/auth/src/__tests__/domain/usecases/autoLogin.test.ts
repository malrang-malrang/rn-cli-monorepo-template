import { createAutoLoginUseCase } from '../../../domain/usecases/autoLogin';

describe('createAutoLoginUseCase', () => {
  it('delegates auto login to the auth repository', async () => {
    const authRepository = {
      autoLogin: jest.fn(async () => ({
        accessToken: 'stored-access-token',
        refreshToken: 'stored-refresh-token',
      })),
      login: jest.fn(),
    };

    const autoLogin = createAutoLoginUseCase({
      authRepository,
    });

    const result = await autoLogin();

    expect(authRepository.autoLogin).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      accessToken: 'stored-access-token',
      refreshToken: 'stored-refresh-token',
    });
  });
});
