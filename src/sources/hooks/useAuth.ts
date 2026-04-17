import { useMemo } from 'react';

import type { AuthActions } from '../../../packages/feature/auth/src';
import { useAppDependencies } from '../app/di/AppDependenciesProvider';

export function useAuth(): AuthActions {
  const { auth } = useAppDependencies();

  return useMemo(
    () => ({
      autoLogin: auth.autoLogin,
      checkAppVersion: auth.checkAppVersion,
      login: auth.login,
    }),
    [auth],
  );
}
