import type { AppVersion } from '../../domain/entities/AppVersion';
import { toSafeString } from '../utils/toSafeString';

export interface AppVersionResponseDto {
  description?: string;
  forceUpdateVersion?: string;
  latestVersion?: string;
  minSupportedVersion?: string;
}

export function mapAppVersionResponseDtoToEntity(
  dto: AppVersionResponseDto | null | undefined,
): AppVersion {
  return {
    latestVersion: toSafeString(dto?.latestVersion),
    minSupportedVersion: toSafeString(dto?.minSupportedVersion),
    forceUpdateVersion: toSafeString(dto?.forceUpdateVersion),
    description: toSafeString(dto?.description),
  };
}
