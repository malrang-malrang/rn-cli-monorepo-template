import React, { useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useAlert } from '@workspace/design-system';
import type { SocialLoginType } from '../../domain/entities/SocialLoginType';
import { useAuthFlow } from '../navigation/AuthFlowContext';
import { authRoutes, type AuthStackParamList } from '../navigation/authRoutes';
import { AuthLoginScreen as AuthLoginTemplate } from '../ui/AuthLoginScreen';

type Props = NativeStackScreenProps<AuthStackParamList, 'AuthLogin'>;

export function AuthLoginFeatureScreen({ navigation }: Props) {
  const { auth, onAuthenticated } = useAuthFlow();
  const { open } = useAlert();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      setIsLoading(true);

      try {
        const session = await auth.autoLogin();

        if (session?.accessToken && isMounted) {
          onAuthenticated();
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, [auth, onAuthenticated]);

  async function handlePressSocial(type: SocialLoginType) {
    setIsLoading(true);

    try {
      await auth.login({
        socialType: type,
        token: `mock-${type}-token`,
      });

      onAuthenticated();
    } catch (error) {
      open({
        dismissible: true,
        message:
          error instanceof Error
            ? error.message
            : '소셜 로그인 예시 요청 중 오류가 발생했습니다.',
        title: '로그인 실패',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLoginTemplate
      isLoading={isLoading}
      onPressTerms={() => navigation.navigate(authRoutes.terms().screen)}
      onPressSocial={handlePressSocial}
    />
  );
}
