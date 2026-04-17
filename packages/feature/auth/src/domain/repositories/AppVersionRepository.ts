import type { AppVersion } from '../entities/AppVersion';

export interface AppVersionRepository {
  getAppVersion(): Promise<AppVersion>;
}
