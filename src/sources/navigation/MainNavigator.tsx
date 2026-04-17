import React, { createContext, useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Text, colors } from '@workspace/design-system';
import { UserNavigator } from '../../../packages/feature/user/src';

export type MainStackParamList = {
  UserTab: undefined;
};

export const mainRoutes = {
  userTab(): {
    screen: keyof MainStackParamList;
  } {
    return {
      screen: 'UserTab',
    };
  },
} as const;

interface MainFlowValue {
  onRequestAuth: () => void;
}

const MainFlowContext = createContext<MainFlowValue | null>(null);

function useMainFlow() {
  const value = useContext(MainFlowContext);

  if (!value) {
    throw new Error('MainFlowContext is missing.');
  }

  return value;
}

function MainUserTabScreen() {
  const { onRequestAuth } = useMainFlow();

  return (
    <View style={styles.screen}>
      <View style={styles.shellHeader}>
        <Text style={styles.eyebrow} weight="semiBold">
          Main
        </Text>
        <Text style={styles.title} weight="bold">
          메인 앱 셸
        </Text>
        <Text lineHeight={22} style={styles.description} weight="regular">
          현재는 `UserTab` 하나만 연결된 상태이며, 이후 다른 탭이나 feature를 여기에 계속
          확장할 수 있습니다.
        </Text>
      </View>

      <View style={styles.tabCard}>
        <Text style={styles.tabTitle} weight="bold">
          User Tab
        </Text>
        <Text lineHeight={20} style={styles.tabDescription} weight="regular">
          Main 아래에 연결된 첫 번째 feature 탭 예시입니다.
        </Text>
      </View>

      <View style={styles.content}>
        <UserNavigator onRequestAuth={onRequestAuth} />
      </View>
    </View>
  );
}

export interface MainNavigatorProps {
  onRequestAuth: () => void;
}

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainNavigator({ onRequestAuth }: MainNavigatorProps) {
  return (
    <MainFlowContext.Provider value={{ onRequestAuth }}>
      <Stack.Navigator
        screenOptions={{
          contentStyle: {
            backgroundColor: colors.negative,
          },
          headerShown: false,
        }}
      >
        <Stack.Screen component={MainUserTabScreen} name="UserTab" />
      </Stack.Navigator>
    </MainFlowContext.Provider>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  description: {
    color: colors.grey_3,
    fontSize: 14,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  screen: {
    backgroundColor: colors.negative,
    flex: 1,
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  shellHeader: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 24,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  tabCard: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  tabDescription: {
    color: colors.grey_3,
    fontSize: 13,
  },
  tabTitle: {
    color: colors.navy_1,
    fontSize: 18,
  },
  title: {
    color: colors.navy_1,
    fontSize: 24,
    lineHeight: 30,
  },
});
