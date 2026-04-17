import React, { createContext, useContext } from 'react';

import type { AuthActions } from '../types/AuthActions';

export interface AuthFlowValue {
  auth: AuthActions;
  onAuthenticated: () => void;
}

const AuthFlowContext = createContext<AuthFlowValue | null>(null);

export function AuthFlowProvider({
  children,
  value,
}: React.PropsWithChildren<{ value: AuthFlowValue }>) {
  return (
    <AuthFlowContext.Provider value={value}>
      {children}
    </AuthFlowContext.Provider>
  );
}

export function useAuthFlow() {
  const value = useContext(AuthFlowContext);

  if (!value) {
    throw new Error('AuthFlowProvider is missing.');
  }

  return value;
}
