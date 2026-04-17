import type { AuthSession } from '../../domain/entities/AuthSession';
import { toSafeString } from '../utils/toSafeString';

export interface LoginResponseDto {
  accessToken?: string;
  refreshToken?: string;
}

export function mapLoginResponseDtoToEntity(
  dto: LoginResponseDto | null | undefined,
): AuthSession {
  return {
    accessToken: toSafeString(dto?.accessToken),
    refreshToken: toSafeString(dto?.refreshToken),
  };
}
