import { Linking, Platform } from 'react-native';

import type { AppStoreRedirectOptions, AppStoreRedirector } from '../../domain/services/AppStoreRedirector';

function resolveStoreUrl(options: AppStoreRedirectOptions): string | undefined {
  if (Platform.OS === 'ios') {
    return options.iosUrl ?? options.fallbackUrl;
  }

  return options.androidUrl ?? options.fallbackUrl;
}

export function createAppStoreRedirector(): AppStoreRedirector {
  return {
    async openStore(options: AppStoreRedirectOptions): Promise<boolean> {
      const targetUrl = resolveStoreUrl(options);

      if (!targetUrl) {
        return false;
      }

      const canOpen = await Linking.canOpenURL(targetUrl);

      if (!canOpen) {
        return false;
      }

      await Linking.openURL(targetUrl);
      return true;
    },
  };
}
