import type { AuthSession } from '../entities/AuthSession';
import type { SocialLoginType } from '../entities/SocialLoginType';

export interface LoginParams {
  socialType: SocialLoginType;
  token: string;
}

export interface AuthRepository {
  autoLogin(): Promise<AuthSession | null>;
  login(params: LoginParams): Promise<AuthSession>;
}
