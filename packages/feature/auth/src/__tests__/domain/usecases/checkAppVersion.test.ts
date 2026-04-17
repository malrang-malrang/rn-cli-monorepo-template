import { Linking } from 'react-native';

import { createAppStoreRedirector } from '../../../data/services/createReactNativeAppStoreRedirector';
import { createCheckAppVersionUseCase } from '../../../domain/usecases/checkAppVersion';

jest.mock('react-native', () => ({
  Linking: {
    canOpenURL: jest.fn(),
    openURL: jest.fn(),
  },
  Platform: {
    OS: 'ios',
  },
}));

describe('createCheckAppVersionUseCase', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('opens the store when the current version is below the supported range', async () => {
    const storeRedirector = createAppStoreRedirector();
    const repository = {
      getAppVersion: jest.fn(async () => ({
        latestVersion: '2.0.0',
        minSupportedVersion: '1.4.0',
        forceUpdateVersion: '1.5.0',
        description: '업데이트가 필요합니다.',
      })),
    };

    (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);

    const checkAppVersion = createCheckAppVersionUseCase({
      appStoreRedirector: storeRedirector,
      appVersionRepository: repository,
    });
    const result = await checkAppVersion({
      currentVersion: '1.2.0',
      storeRedirect: {
        iosUrl: 'https://apps.apple.com/app/example-app/id123456789',
      },
    });

    expect(result.hasUpdate).toBe(true);
    expect(result.isBelowMinimum).toBe(true);
    expect(result.requiresForceUpdate).toBe(true);
    expect(result.didOpenStore).toBe(true);
    expect(Linking.openURL).toHaveBeenCalledWith(
      'https://apps.apple.com/app/example-app/id123456789',
    );
  });
});
