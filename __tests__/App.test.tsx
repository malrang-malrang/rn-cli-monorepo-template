/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('@react-navigation/native', () => {
  return {
    DefaultTheme: {
      colors: {
        background: '#fff',
        border: '#ddd',
        card: '#fff',
        primary: '#000',
        text: '#000',
      },
    },
    NavigationContainer: ({ children }: { children: React.ReactNode }) => children,
  };
}, { virtual: true });

jest.mock('@react-navigation/native-stack', () => {
  return {
    createNativeStackNavigator: () => {
      const Navigator = ({ children }: { children: React.ReactNode }) => children;
      const Screen = ({ component: Component }: { component: React.ComponentType<any> }) => (
        <Component
          navigation={{
            goBack: jest.fn(),
            navigate: jest.fn(),
            replace: jest.fn(),
          }}
          route={{ key: 'test', name: 'Home' }}
        />
      );

      return { Navigator, Screen };
    },
  };
}, { virtual: true });

jest.mock('react-native-screens', () => ({
  enableScreens: jest.fn(),
}), { virtual: true });

jest.mock('react-native-gesture-handler', () => {
  return {
    GestureHandlerRootView: ({ children }: { children: React.ReactNode }) => children,
  };
}, { virtual: true });

jest.mock('react-native-haptic-feedback', () => ({
  trigger: jest.fn(),
}), { virtual: true });

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    clear: jest.fn(),
    getAllKeys: jest.fn(async () => []),
    getItem: jest.fn(async () => null),
    removeItem: jest.fn(async () => {}),
    setItem: jest.fn(async () => {}),
  },
}), { virtual: true });

jest.mock('react-native-reanimated', () => {
  const ReactMock = require('react');
  const { ScrollView, View } = require('react-native');

  return {
    __esModule: true,
    default: {
      ScrollView,
      View,
    },
    useAnimatedScrollHandler: () => jest.fn(),
    useAnimatedStyle: (updater: () => object) => updater(),
    useSharedValue: <T,>(value: T) => ({ value }),
    withTiming: <T,>(value: T) => value,
  };
});

jest.mock('@gorhom/bottom-sheet', () => {
  const ReactMock = require('react');
  const { View } = require('react-native');

  const MockBottomSheet = ReactMock.forwardRef(
    (
      { children }: { children: React.ReactNode },
      ref: React.ForwardedRef<{
        close: () => void;
        expand: () => void;
        forceClose: () => void;
        snapToIndex: () => void;
      }>,
    ) => {
      ReactMock.useImperativeHandle(ref, () => ({
        close: jest.fn(),
        expand: jest.fn(),
        forceClose: jest.fn(),
        snapToIndex: jest.fn(),
      }));

      return <View>{children}</View>;
    },
  );

  const BottomSheetBackdrop = ({ children }: { children?: React.ReactNode }) => (
    <View>{children}</View>
  );

  const BottomSheetView = ({ children }: { children?: React.ReactNode }) => (
    <View>{children}</View>
  );

  return {
    __esModule: true,
    default: MockBottomSheet,
    BottomSheetBackdrop,
    BottomSheetView,
  };
}, { virtual: true });

jest.mock('react-native-calendars', () => {
  const { View } = require('react-native');

  return {
    CalendarList: ({ children }: { children?: React.ReactNode }) => (
      <View>{children}</View>
    ),
    LocaleConfig: {
      defaultLocale: 'ko',
      locales: {},
    },
  };
}, { virtual: true });

test('renders correctly', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer;

  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<App />);
  });

  expect(tree!).toBeTruthy();
});
