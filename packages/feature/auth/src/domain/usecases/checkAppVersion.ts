import type { AppVersionCheckResult } from '../entities/AppVersionCheckResult';
import type { AppVersionRepository } from '../repositories/AppVersionRepository';
import type {
  AppStoreRedirectOptions,
  AppStoreRedirector,
} from '../services/AppStoreRedirector';
import { compareVersionStrings } from '../utils/compareVersionStrings';

export interface CheckAppVersionParams {
  currentVersion: string;
  storeRedirect?: AppStoreRedirectOptions;
}

export interface CheckAppVersionDependencies {
  appVersionRepository: AppVersionRepository;
  appStoreRedirector: AppStoreRedirector;
}

export function createCheckAppVersionUseCase(
  dependencies: CheckAppVersionDependencies,
) {
  return async function checkAppVersion(
    params: CheckAppVersionParams,
  ): Promise<AppVersionCheckResult> {
    const appVersion = await dependencies.appVersionRepository.getAppVersion();

    const hasUpdate =
      compareVersionStrings(params.currentVersion, appVersion.latestVersion) < 0;
    const isBelowMinimum =
      compareVersionStrings(
        params.currentVersion,
        appVersion.minSupportedVersion,
      ) < 0;
    const requiresForceUpdate =
      compareVersionStrings(
        params.currentVersion,
        appVersion.forceUpdateVersion,
      ) < 0;

    const shouldOpenStore = isBelowMinimum || requiresForceUpdate;
    const didOpenStore = shouldOpenStore
      ? await dependencies.appStoreRedirector.openStore(
          params.storeRedirect ?? {},
        )
      : false;

    return {
      appVersion,
      currentVersion: params.currentVersion,
      didOpenStore,
      hasUpdate,
      isBelowMinimum,
      requiresForceUpdate,
    };
  };
}
