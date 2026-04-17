export type UserStackParamList = {
  UserHome: undefined;
};

export const userRoutes = {
  home(): {
    screen: keyof UserStackParamList;
  } {
    return {
      screen: 'UserHome',
    };
  },
} as const;
