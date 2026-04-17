import type { AppVersion } from './AppVersion';

export interface AppVersionCheckResult {
  appVersion: AppVersion;
  currentVersion: string;
  didOpenStore: boolean;
  hasUpdate: boolean;
  isBelowMinimum: boolean;
  requiresForceUpdate: boolean;
}
