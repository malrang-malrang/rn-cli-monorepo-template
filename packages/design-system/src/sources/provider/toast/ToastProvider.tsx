import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

import { LocalImage } from '../../components/image/LocalImage';
import { colors } from '../../../resources/colors';
import { Text } from '../../components/text/Text';
import { ToastContext } from './context';
import type {
  ShowToastParams,
  ToastProviderProps,
  ToastVariant,
} from './types';

const TOAST_THEME: Record<
  ToastVariant,
  {
    badgeBackgroundColor: string;
    badgeLabel: string;
    badgeTextColor: string;
    borderColor: string;
    iconName: 'persongrey52';
  }
> = {
  error: {
    badgeBackgroundColor: colors.red_3,
    badgeLabel: 'ER',
    badgeTextColor: colors.red_4,
    borderColor: colors.red_2,
    iconName: 'persongrey52',
  },
  info: {
    badgeBackgroundColor: colors.blue_2,
    badgeLabel: 'IN',
    badgeTextColor: colors.blue_3,
    borderColor: colors.blue_4,
    iconName: 'persongrey52',
  },
  success: {
    badgeBackgroundColor: colors.yellow_4,
    badgeLabel: 'OK',
    badgeTextColor: colors.primary,
    borderColor: colors.secondary,
    iconName: 'persongrey52',
  },
};

const HAPTIC_OPTIONS = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
} as const;

export function ToastProvider({
  children,
  defaultDuration = 2200,
}: ToastProviderProps) {
  const insets = useSafeAreaInsets();
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState<ToastVariant>('success');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const animateIn = useCallback(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        duration: 200,
        easing: Easing.out(Easing.cubic),
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        duration: 200,
        easing: Easing.out(Easing.cubic),
        toValue: 0,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY]);

  const animateOut = useCallback(
    (callback?: () => void) => {
      Animated.parallel([
        Animated.timing(opacity, {
          duration: 180,
          easing: Easing.in(Easing.cubic),
          toValue: 0,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          duration: 180,
          easing: Easing.in(Easing.cubic),
          toValue: 20,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          callback?.();
        }
      });
    },
    [opacity, translateY],
  );

  const hide = useCallback(() => {
    clearTimer();
    animateOut(() => {
      setVisible(false);
      setMessage('');
      setVariant('success');
    });
  }, [animateOut, clearTimer]);

  const show = useCallback(
    ({
      duration,
      message: nextMessage,
      variant: nextVariant = 'success',
    }: ShowToastParams) => {
      const resolvedDuration = duration ?? defaultDuration;

      clearTimer();
      setMessage(nextMessage);
      setVariant(nextVariant);
      ReactNativeHapticFeedback.trigger('impactLight', HAPTIC_OPTIONS);

      if (visible) {
        animateOut(() => {
          setVisible(true);
          animateIn();
        });
      } else {
        setVisible(true);
        animateIn();
      }

      if (resolvedDuration > 0) {
        timerRef.current = setTimeout(() => {
          hide();
        }, resolvedDuration);
      }
    },
    [animateIn, animateOut, clearTimer, defaultDuration, hide, visible],
  );

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const value = useMemo(
    () => ({
      hide,
      show,
    }),
    [hide, show],
  );
  const currentTheme = TOAST_THEME[variant];

  return (
    <ToastContext.Provider value={value}>
      {children}

      <KeyboardAvoidingView
        behavior={Platform.select({ android: 'height', ios: 'padding' })}
        pointerEvents="box-none"
        style={StyleSheet.absoluteFill}
      >
        <SafeAreaView pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          <View
            pointerEvents="box-none"
            style={[
              styles.overlay,
              {
                paddingBottom: insets.bottom + 8,
              },
            ]}
          >
            {visible ? (
              <Animated.View
                style={{
                  opacity,
                  transform: [{ translateY }],
                }}
              >
                <Pressable onPress={hide}>
                  <View
                    style={[
                      styles.toast,
                      { borderColor: currentTheme.borderColor },
                    ]}
                  >
                    <View
                      style={[
                        styles.badge,
                        {
                          backgroundColor: currentTheme.badgeBackgroundColor,
                        },
                      ]}
                    >
                      <LocalImage
                        name={currentTheme.iconName}
                        resizeMode="contain"
                        style={styles.icon}
                      />
                    </View>
                    <View style={styles.content}>
                      <Text
                        style={[
                          styles.badgeText,
                          { color: currentTheme.badgeTextColor },
                        ]}
                      >
                        {currentTheme.badgeLabel}
                      </Text>
                      <Text style={styles.message}>{message}</Text>
                    </View>
                  </View>
                </Pressable>
              </Animated.View>
            ) : null}
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    borderRadius: 999,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  badgeText: {
    fontSize: 11,
  },
  content: {
    gap: 2,
    maxWidth: 220,
    minWidth: 120,
  },
  icon: {
    height: 18,
    width: 18,
  },
  message: {
    color: colors.navy_1,
    flexShrink: 1,
    fontSize: 15,
    lineHeight: 20,
  },
  overlay: {
    alignItems: 'center',
    bottom: 0,
    elevation: 40,
    justifyContent: 'flex-end',
    left: 0,
    paddingHorizontal: 16,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 40,
  },
  toast: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.blue_1,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000000',
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
  },
});
