import React, { useCallback, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { Button } from '../../components/button/Button';
import { Text } from '../../components/text/Text';
import { colors } from '../../../resources/colors';
import { AlertContext } from './context';
import type {
  AlertOptions,
  AlertProviderProps,
} from './types';

function toErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return 'An unexpected error occurred.';
}

function renderDefaultErrorAction(close: () => void) {
  return (
    <Button
      label="Confirm"
      onPress={() => {
        close();
      }}
      style={styles.actionButton}
    />
  );
}

export function AlertProvider({ children }: AlertProviderProps) {
  const [visible, setVisible] = useState(false);
  const [options, setOptions] = useState<AlertOptions | null>(null);
  const insets = useSafeAreaInsets();

  const close = useCallback(() => {
    setVisible(false);
    options?.onClose?.();
  }, [options]);

  const open = useCallback((nextOptions: AlertOptions) => {
    setOptions(nextOptions ?? {});
    setVisible(true);
  }, []);

  const error = useCallback(
    (caughtError: unknown) => {
      open({
        children: renderDefaultErrorAction,
        dismissible: true,
        title: toErrorMessage(caughtError),
      });
    },
    [open],
  );

  const value = useMemo(
    () => ({
      error,
      open,
    }),
    [error, open],
  );

  const dismissible = options?.dismissible ?? true;
  const resolvedChildren =
    typeof options?.children === 'function'
      ? options.children(close)
      : options?.children;

  return (
    <AlertContext.Provider value={value}>
      {children}

      <Modal
        animationType="fade"
        onRequestClose={() => {
          if (dismissible) {
            close();
          }
        }}
        presentationStyle={Platform.OS === 'ios' ? 'overFullScreen' : undefined}
        statusBarTranslucent={Platform.OS === 'android'}
        transparent
        visible={visible}>
        <Pressable
          onPress={dismissible ? close : undefined}
          style={styles.backdrop}
        />

        <KeyboardAvoidingView
          behavior={Platform.select({ android: 'height', ios: 'padding' })}
          keyboardVerticalOffset={
            Platform.select({ android: -20, ios: insets.top + 8 }) as number
          }
          style={styles.flex}>
          <SafeAreaView pointerEvents="box-none" style={styles.safeArea}>
            <View
              pointerEvents="box-none"
              style={[styles.centerWrap, options?.contentStyle]}>
              <View style={[styles.card, options?.innerStyle]}>
                {options?.title ? (
                  typeof options.title === 'string' ? (
                    <View style={styles.titleRow}>
                      <Text lineHeight={31} style={styles.title} weight="bold">
                        {options.title}
                      </Text>
                      {options.isBadge ? (
                        <View style={styles.badge}>
                          <Text style={styles.badgeText} weight="semiBold">
                            DS
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  ) : (
                    options.title
                  )
                ) : null}

                {options?.message ? (
                  typeof options.message === 'string' ? (
                    <Text
                      lineHeight={23}
                      style={styles.message}
                      weight="medium">
                      {options.message}
                    </Text>
                  ) : (
                    options.message
                  )
                ) : null}

                {resolvedChildren ? (
                  <View style={styles.childrenWrap}>{resolvedChildren}</View>
                ) : null}
              </View>
            </View>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </Modal>
    </AlertContext.Provider>
  );
}

const styles = StyleSheet.create({
  actionButton: {
    width: '100%',
  },
  backdrop: {
    backgroundColor: 'rgba(0,0,0,0.45)',
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: colors.yellow_4,
    borderRadius: 999,
    justifyContent: 'center',
    minWidth: 32,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 11,
  },
  card: {
    backgroundColor: colors.blue_1,
    borderRadius: 24,
    elevation: 12,
    gap: 8,
    paddingBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
    shadowColor: '#000000',
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    width: '100%',
  },
  centerWrap: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  childrenWrap: {
    marginTop: 6,
  },
  flex: {
    flex: 1,
  },
  message: {
    color: colors.grey_3,
    fontSize: 15,
  },
  safeArea: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  title: {
    color: colors.navy_1,
    fontSize: 22,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
});
