import { appApi } from '@workspace/core-mobile';

import type { AppVersion } from '../../../domain/entities/AppVersion';
import type { AppVersionRepository } from '../../../domain/repositories/AppVersionRepository';
import type { AppVersionRequestDto } from '../../dto/AppVersionRequestDto';
import {
  mapAppVersionResponseDtoToEntity,
  type AppVersionResponseDto,
} from '../../dto/AppVersionResponseDto';

const APP_VERSION_ENDPOINT = 'example';

export function createAppVersionRepository(): AppVersionRepository {
  return {
    async getAppVersion(): Promise<AppVersion> {
      const request: AppVersionRequestDto | undefined = undefined;

      const response = await appApi<AppVersionResponseDto, AppVersionRequestDto>('get', APP_VERSION_ENDPOINT, request, {
        skipAuth: true,
      });

      return mapAppVersionResponseDtoToEntity(response.data);
    },
  };
}
