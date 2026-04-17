import type {
  CheckAppVersionParams,
} from '../../domain/usecases/checkAppVersion';
import type { AuthSession } from '../../domain/entities/AuthSession';
import type { AppVersionCheckResult } from '../../domain/entities/AppVersionCheckResult';
import type { LoginParams } from '../../domain/repositories/AuthRepository';

export interface AuthActions {
  autoLogin: () => Promise<AuthSession | null>;
  checkAppVersion: (
    params: CheckAppVersionParams,
  ) => Promise<AppVersionCheckResult>;
  login: (params: LoginParams) => Promise<AuthSession>;
}
