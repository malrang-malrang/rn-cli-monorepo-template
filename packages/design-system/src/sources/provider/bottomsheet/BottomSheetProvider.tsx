import React, { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BackHandler, Platform, StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';
import GorhomBottomSheet, { BottomSheetBackdrop, BottomSheetView, type BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../../../resources/colors';
import { BottomSheetContext } from './context';
import type { BottomSheetOpenOptions, BottomSheetProviderProps } from './types';

function BackdropComponent(props: BottomSheetBackdropProps) {
  return <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.3} pressBehavior="close" />;
}

function resolveToNode(input: ReactNode | (() => ReactNode)) {
  let current: ReactNode | (() => ReactNode) = input;

  for (let index = 0; index < 3; index += 1) {
    if (typeof current === 'function') {
      current = current();
      continue;
    }

    break;
  }

  return current as ReactNode;
}

export function BottomSheetProvider({ children }: BottomSheetProviderProps) {
  const insets = useSafeAreaInsets();
  const sheetRef = useRef<GorhomBottomSheet>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dismissRef = useRef<(() => void) | undefined>(undefined);
  const pendingExpandRef = useRef(false);
  const openedOnceRef = useRef(false);
  const unmountFrameRef = useRef<number | null>(null);

  const [header, setHeader] = useState<ReactNode | null>(null);
  const [contentNode, setContentNode] = useState<ReactNode | null>(null);
  const [enablePanDownToClose, setEnablePanDownToClose] = useState(true);
  const [backgroundStyle, setBackgroundStyle] = useState<StyleProp<ViewStyle>>();
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [renderTick, setRenderTick] = useState(0);

  const forceExpand = useCallback(() => {
    requestAnimationFrame(() => {
      sheetRef.current?.snapToIndex(0);
      sheetRef.current?.expand();
    });
  }, []);

  const scheduleExpandBurst = useCallback(() => {
    forceExpand();
    setTimeout(forceExpand, 50);
    setTimeout(forceExpand, 150);
  }, [forceExpand]);

  const doExpand = useCallback(() => {
    if (!pendingExpandRef.current) {
      return;
    }

    pendingExpandRef.current = false;
    openedOnceRef.current = true;
    setIsOpen(true);
    sheetRef.current?.expand();
    scheduleExpandBurst();
  }, [scheduleExpandBurst]);

  const close = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const open = useCallback(
    (options: BottomSheetOpenOptions) => {
      if (unmountFrameRef.current !== null) {
        cancelAnimationFrame(unmountFrameRef.current);
        unmountFrameRef.current = null;
      }

      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }

      dismissRef.current = options.onDismiss;
      setHeader(options.header ?? null);
      setContentNode(resolveToNode(options.children));
      setEnablePanDownToClose(options.enablePanDownToClose ?? true);
      setBackgroundStyle(options.backgroundStyle);
      setIsMounted(true);
      setRenderTick(value => value + 1);

      pendingExpandRef.current = true;
      openedOnceRef.current = false;

      fallbackTimerRef.current = setTimeout(() => {
        doExpand();
        fallbackTimerRef.current = null;
      }, 120);
    },
    [doExpand],
  );

  const handleClose = useCallback(() => {
    const onDismiss = dismissRef.current;
    dismissRef.current = undefined;

    setHeader(null);
    setContentNode(null);
    setBackgroundStyle(undefined);
    setIsOpen(false);

    pendingExpandRef.current = false;
    openedOnceRef.current = false;

    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    unmountFrameRef.current = requestAnimationFrame(() => {
      setIsMounted(false);
      unmountFrameRef.current = null;
    });

    onDismiss?.();
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'android' || !isOpen) {
      return;
    }

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });

    return () => {
      subscription.remove();
    };
  }, [close, isOpen]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
      }

      if (unmountFrameRef.current !== null) {
        cancelAnimationFrame(unmountFrameRef.current);
      }
    };
  }, []);

  const value = useMemo(
    () => ({
      close,
      isOpen,
      open,
    }),
    [close, isOpen, open],
  );

  return (
    <BottomSheetContext.Provider value={value}>
      {children}

      {isMounted ? (
        <GorhomBottomSheet
          ref={sheetRef}
          index={-1}
          backdropComponent={BackdropComponent}
          backgroundStyle={[styles.background, backgroundStyle]}
          bottomInset={Platform.OS === 'ios' ? 28 : insets.bottom + 28}
          detached
          enableDynamicSizing
          enablePanDownToClose={enablePanDownToClose}
          handleIndicatorStyle={styles.indicator}
          keyboardBehavior="interactive"
          keyboardBlurBehavior="restore"
          onClose={handleClose}
          style={styles.sheet}
        >
          <BottomSheetView>
            {header ? <View style={styles.headerWrap}>{header}</View> : null}

            <View
              key={renderTick}
              onLayout={() => {
                doExpand();

                if (openedOnceRef.current) {
                  scheduleExpandBurst();
                }
              }}
              style={styles.contentWrap}
            >
              {contentNode}
            </View>
          </BottomSheetView>
        </GorhomBottomSheet>
      ) : null}
    </BottomSheetContext.Provider>
  );
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: colors.blue_1,
    borderRadius: 28,
  },
  contentWrap: {
    minHeight: 1,
    paddingHorizontal: 24,
  },
  headerWrap: {
    paddingBottom: 4,
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  indicator: {
    backgroundColor: colors.grey_4,
    borderRadius: 999,
    height: 4,
    width: 48,
  },
  sheet: {
    marginBottom: 10,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
});
