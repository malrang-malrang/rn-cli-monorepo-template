import React, { useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme, NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, DesignSystemWorkspaceScreen } from '@workspace/design-system';
import { AuthNavigator, AuthWorkspaceScreen, authRoutes, type AuthStackParamList } from '@workspace/feature-auth';
import { useAppDependencies } from '../app/di/AppDependenciesProvider';
import { MainNavigator, mainRoutes, type MainStackParamList } from './MainNavigator';
import { HomeScreen } from '../screens/HomeScreen';
import { UserWorkspaceScreen } from '../../../packages/feature/user/src';

export type RootStackParamList = {
  DevHome: undefined;
  Entry: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  AuthWorkspace: undefined;
  Main: NavigatorScreenParams<MainStackParamList> | undefined;
  UserWorkspace: undefined;
  Workspace: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.negative,
    border: colors.grey_4,
    card: colors.blue_1,
    primary: colors.primary,
    text: colors.navy_1,
  },
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName={__DEV__ ? 'DevHome' : 'Entry'}
        screenOptions={{
          contentStyle: {
            backgroundColor: colors.negative,
          },
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.blue_1,
          },
          headerTintColor: colors.navy_1,
        }}
      >
        {__DEV__ ? (
          <Stack.Screen
            component={HomeScreen}
            name="DevHome"
            options={{ headerShown: false, title: 'Workspace Home' }}
          />
        ) : null}
        <Stack.Screen component={EntryScreen} name="Entry" options={{ headerShown: false }} />
        <Stack.Screen component={AuthRouteScreen} name="Auth" options={{ headerShown: false }} />
        {__DEV__ ? (
          <Stack.Screen
            component={AuthWorkspaceRouteScreen}
            name="AuthWorkspace"
            options={{ headerShown: false, title: 'Auth Workspace' }}
          />
        ) : null}
        <Stack.Screen component={MainRouteScreen} name="Main" options={{ headerShown: false }} />
        {__DEV__ ? (
          <Stack.Screen
            component={UserWorkspaceRouteScreen}
            name="UserWorkspace"
            options={{ headerShown: false, title: 'User Workspace' }}
          />
        ) : null}
        {__DEV__ ? (
          <Stack.Screen
            component={WorkspaceRouteScreen}
            name="Workspace"
            options={{ headerShown: false, title: 'Workspace' }}
          />
        ) : null}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function WorkspaceRouteScreen({}: NativeStackScreenProps<RootStackParamList, 'Workspace'>) {
  return <DesignSystemWorkspaceScreen />;
}

function AuthWorkspaceRouteScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'AuthWorkspace'>) {
  return (
    <AuthWorkspaceScreen
      onGoBack={() => navigation.navigate('DevHome')}
      onOpenLogin={() => navigation.navigate('Auth', authRoutes.login())}
      onOpenTerms={() => navigation.navigate('Auth', authRoutes.terms())}
    />
  );
}

function UserWorkspaceRouteScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'UserWorkspace'>) {
  return (
    <UserWorkspaceScreen onGoBack={() => navigation.navigate('DevHome')} onOpenUserHome={() => navigation.navigate('Main', mainRoutes.userTab())} />
  );
}

function EntryScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Entry'>) {
  const { auth } = useAppDependencies();
  const [isResolved, setIsResolved] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      const session = await auth.autoLogin();

      if (!isMounted) {
        return;
      }

      setIsResolved(true);

      if (session?.accessToken) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main', params: mainRoutes.userTab() }],
        });
        return;
      }

      navigation.reset({
        index: 0,
        routes: [{ name: 'Auth', params: authRoutes.login() }],
      });
    }

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, [auth, navigation]);

  if (!isResolved) {
    return null;
  }

  return null;
}

function AuthRouteScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Auth'>) {
  const { auth } = useAppDependencies();

  return (
    <AuthNavigator
      auth={auth}
      onAuthenticated={() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main', params: mainRoutes.userTab() }],
        });
      }}
    />
  );
}

function MainRouteScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Main'>) {
  return (
    <MainNavigator
      onRequestAuth={() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Auth', params: authRoutes.login() }],
        });
      }}
    />
  );
}

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'DevHome'>;
export type WorkspaceScreenProps = NativeStackScreenProps<RootStackParamList, 'Workspace'>;
