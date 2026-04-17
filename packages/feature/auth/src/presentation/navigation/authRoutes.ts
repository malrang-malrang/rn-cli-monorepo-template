export type AuthStackParamList = {
  AuthLogin: undefined;
  AuthTerms: undefined;
};

export const authRoutes = {
  login(): {
    screen: keyof AuthStackParamList;
  } {
    return {
      screen: 'AuthLogin',
    };
  },
  terms(): {
    screen: keyof AuthStackParamList;
  } {
    return {
      screen: 'AuthTerms',
    };
  },
} as const;
