import { appApi } from '@workspace/core-mobile';

import { createAppVersionRepository } from '../../../../data/repositories/appVersion/createAppVersionRepository';

jest.mock('@workspace/core-mobile', () => ({
  appApi: jest.fn(),
}));

describe('createAppVersionRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('converts response dto to entity inside the repository', async () => {
    (appApi as jest.Mock).mockResolvedValue({
      data: {
        description: '새 버전이 있어요.',
        forceUpdateVersion: '1.0.0',
        latestVersion: '1.3.0',
        minSupportedVersion: '1.1.0',
      },
      error: {
        errorCode: '',
        message: '',
      },
      status: 200,
      success: true,
    });

    const repository = createAppVersionRepository();
    const result = await repository.getAppVersion();

    expect(appApi).toHaveBeenCalledWith('get', 'example', undefined, {
      skipAuth: true,
    });
    expect(result).toEqual({
      latestVersion: '1.3.0',
      minSupportedVersion: '1.1.0',
      forceUpdateVersion: '1.0.0',
      description: '새 버전이 있어요.',
    });
  });
});
