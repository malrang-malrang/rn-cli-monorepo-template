import type { AuthSession } from '../entities/AuthSession';
import type { AuthRepository } from '../repositories/AuthRepository';

export interface AutoLoginDependencies {
  authRepository: AuthRepository;
}

export function createAutoLoginUseCase(
  dependencies: AutoLoginDependencies,
) {
  return async function autoLogin(): Promise<AuthSession | null> {
    return dependencies.authRepository.autoLogin();
  };
}
