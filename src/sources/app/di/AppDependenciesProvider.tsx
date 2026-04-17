import React, { PropsWithChildren, createContext, useContext } from 'react';

import {
  createAutoLoginUseCase,
  createAuthRepository,
  createCheckAppVersionUseCase,
  createLoginUseCase,
  createReactNativeAppStoreRedirector,
  createAppVersionRepository,
  type AuthActions,
} from '../../../../packages/feature/auth/src';

interface AppDependencies {
  auth: AuthActions;
}

const authRepository = createAuthRepository();

const appDependencies: AppDependencies = {
  auth: {
    autoLogin: createAutoLoginUseCase({
      authRepository,
    }),
    checkAppVersion: createCheckAppVersionUseCase({
      appStoreRedirector: createReactNativeAppStoreRedirector(),
      appVersionRepository: createAppVersionRepository(),
    }),
    login: createLoginUseCase({
      authRepository,
    }),
  },
};

const AppDependenciesContext = createContext<AppDependencies | null>(null);

export function AppDependenciesProvider({ children }: PropsWithChildren) {
  return <AppDependenciesContext.Provider value={appDependencies}>{children}</AppDependenciesContext.Provider>;
}

export function useAppDependencies() {
  const dependencies = useContext(AppDependenciesContext);

  if (!dependencies) {
    throw new Error('AppDependenciesProvider is missing.');
  }

  return dependencies;
}
