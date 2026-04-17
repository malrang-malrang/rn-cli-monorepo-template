import type { AuthSession } from '../entities/AuthSession';
import type { AuthRepository, LoginParams } from '../repositories/AuthRepository';

export interface LoginDependencies {
  authRepository: AuthRepository;
}

export function createLoginUseCase(dependencies: LoginDependencies) {
  return async function login(params: LoginParams): Promise<AuthSession> {
    return dependencies.authRepository.login(params);
  };
}
