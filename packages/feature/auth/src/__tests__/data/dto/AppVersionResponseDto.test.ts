import { mapAppVersionResponseDtoToEntity } from '../../../data/dto/AppVersionResponseDto';

describe('AppVersionResponseDto', () => {
  it('maps optional dto fields into a stable entity', () => {
    expect(
      mapAppVersionResponseDtoToEntity({
        latestVersion: '1.2.0',
      }),
    ).toEqual({
      latestVersion: '1.2.0',
      minSupportedVersion: '',
      forceUpdateVersion: '',
      description: '',
    });
  });
});
