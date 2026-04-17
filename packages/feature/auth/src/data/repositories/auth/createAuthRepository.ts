import { appApi, localStorage } from '@workspace/core-mobile';

import type { AuthSession } from '../../../domain/entities/AuthSession';
import type { AuthRepository, LoginParams } from '../../../domain/repositories/AuthRepository';
import type { LoginRequestDto } from '../../dto/LoginRequestDto';
import {
  mapLoginResponseDtoToEntity,
  type LoginResponseDto,
} from '../../dto/LoginResponseDto';

const LOGIN_ENDPOINT = 'example';
const ACCESS_TOKEN_KEY = 'auth.accessToken';
const REFRESH_TOKEN_KEY = 'auth.refreshToken';

function toLoginRequestDto(params: LoginParams): LoginRequestDto {
  return {
    socialType: params.socialType,
    token: params.token,
  };
}

async function persistSession(session: AuthSession): Promise<void> {
  await Promise.all([
    localStorage.add(ACCESS_TOKEN_KEY, session.accessToken),
    localStorage.add(REFRESH_TOKEN_KEY, session.refreshToken),
  ]);
}

export function createAuthRepository(): AuthRepository {
  return {
    async autoLogin(): Promise<AuthSession | null> {
      const [accessToken, refreshToken] = await Promise.all([
        localStorage.get<string>('auth.accessToken'),
        localStorage.get<string>('auth.refreshToken'),
      ]);

      if (!accessToken) {
        return null;
      }

      return {
        accessToken,
        refreshToken: refreshToken ?? '',
      };
    },
    async login(params: LoginParams): Promise<AuthSession> {
      const response = await appApi<LoginResponseDto, LoginRequestDto>(
        'post',
        LOGIN_ENDPOINT,
        toLoginRequestDto(params),
        {
          skipAuth: true,
        },
      );

      const session = mapLoginResponseDtoToEntity(response.data);
      await persistSession(session);

      return session;
    },
  };
}
