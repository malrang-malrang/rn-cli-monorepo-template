import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from '@workspace/design-system';
import type { AuthActions } from '../types/AuthActions';
import { AuthFlowProvider } from './AuthFlowContext';
import type { AuthStackParamList } from './authRoutes';
import { AuthLoginFeatureScreen } from '../screens/AuthLoginScreen';
import { AuthTermsScreen } from '../screens/AuthTermsScreen';

export interface AuthNavigatorProps {
  auth: AuthActions;
  onAuthenticated: () => void;
}

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator({
  auth,
  onAuthenticated,
}: AuthNavigatorProps) {
  return (
    <AuthFlowProvider value={{ auth, onAuthenticated }}>
      <Stack.Navigator
        screenOptions={{
          contentStyle: {
            backgroundColor: colors.negative,
          },
          headerShown: false,
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.blue_1,
          },
          headerTintColor: colors.navy_1,
        }}
      >
        <Stack.Screen
          component={AuthLoginFeatureScreen}
          name="AuthLogin"
          options={{ title: 'Login' }}
        />
        <Stack.Screen
          component={AuthTermsScreen}
          name="AuthTerms"
          options={{ title: '약관' }}
        />
      </Stack.Navigator>
    </AuthFlowProvider>
  );
}
