import { mapLoginResponseDtoToEntity } from '../../../data/dto/LoginResponseDto';

describe('LoginResponseDto', () => {
  it('maps optional login dto fields into an auth session', () => {
    expect(
      mapLoginResponseDtoToEntity({
        accessToken: 'access-token',
      }),
    ).toEqual({
      accessToken: 'access-token',
      refreshToken: '',
    });
  });
});
