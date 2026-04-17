export interface LoginRequestDto {
  socialType: SocialLoginTypeDto;
  token: string;
}

export type SocialLoginTypeDto = 'apple' | 'google' | 'kakao';
