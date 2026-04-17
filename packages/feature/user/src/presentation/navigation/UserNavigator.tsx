import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from '@workspace/design-system';
import { UserHomeScreen } from '../screens/UserHomeScreen';
import type { UserStackParamList } from './userRoutes';

export interface UserNavigatorProps {
  onGoHome?: () => void;
  onRequestAuth: () => void;
}

const Stack = createNativeStackNavigator<UserStackParamList>();

export function UserNavigator({
  onGoHome,
  onRequestAuth,
}: UserNavigatorProps) {
  return (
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
      <Stack.Screen name="UserHome" options={{ title: 'User Home' }}>
        {() => (
          <UserHomeScreen
            onGoHome={onGoHome}
            onRequestAuth={onRequestAuth}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
