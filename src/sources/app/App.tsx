import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { appCore } from '@workspace/core-mobile';
import {
  AlertProvider,
  BottomSheetProvider,
  ToastProvider,
} from '@workspace/design-system';

import { AppDependenciesProvider } from './di/AppDependenciesProvider';
import { AppNavigator } from '../navigation/AppNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    appCore.init({
      baseURL: 'https://example.com',
      enableLogging: __DEV__,
      refreshTokenEndpoint: 'example',
      storagePrefix: 'rn-template',
      timeout: 20000,
      withCredentials: true,
    });
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AlertProvider>
          <ToastProvider>
            <BottomSheetProvider>
              <AppDependenciesProvider>
                <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
                <AppNavigator />
              </AppDependenciesProvider>
            </BottomSheetProvider>
          </ToastProvider>
        </AlertProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default App;
