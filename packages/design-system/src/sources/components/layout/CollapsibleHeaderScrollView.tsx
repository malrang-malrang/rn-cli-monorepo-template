import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { colors } from '../../../resources/colors';
import { Text } from '../text/Text';

const HEADER_BAR_HEIGHT = 56;
const DIRECTION_THRESHOLD = 8;
const SHOW_AT_OFFSET = 24;
const HIDE_AT_OFFSET = 40;

export interface CollapsibleHeaderScrollViewProps {
  children: React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  onBackPress?: () => void;
  showBackButton?: boolean;
  subtitle?: string;
  title: string;
}

export function CollapsibleHeaderScrollView({
  children,
  contentContainerStyle,
  onBackPress,
  showBackButton = false,
  subtitle,
  title,
}: CollapsibleHeaderScrollViewProps) {
  const insets = useSafeAreaInsets();
  const previousOffsetY = useSharedValue(0);
  const isHeaderHidden = useSharedValue(false);
  const translateY = useSharedValue(0);
  const headerHeight = insets.top + HEADER_BAR_HEIGHT;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      const offsetY = Math.max(event.contentOffset.y, 0);
      const deltaY = offsetY - previousOffsetY.value;

      if (offsetY <= SHOW_AT_OFFSET) {
        if (isHeaderHidden.value) {
          isHeaderHidden.value = false;
          translateY.value = withTiming(0, { duration: 220 });
        }

        previousOffsetY.value = offsetY;
        return;
      }

      if (
        deltaY > DIRECTION_THRESHOLD &&
        offsetY > HIDE_AT_OFFSET &&
        !isHeaderHidden.value
      ) {
        isHeaderHidden.value = true;
        translateY.value = withTiming(-headerHeight, { duration: 220 });
      } else if (deltaY < -DIRECTION_THRESHOLD && isHeaderHidden.value) {
        isHeaderHidden.value = false;
        translateY.value = withTiming(0, { duration: 220 });
      }

      previousOffsetY.value = offsetY;
    },
  });

  const animatedHeaderStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.header,
          {
            height: headerHeight,
            paddingTop: insets.top,
          },
          animatedHeaderStyle,
        ]}
      >
        <View style={styles.headerBar}>
          {showBackButton ? (
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onBackPress}
              style={styles.sideAction}
            >
              <Text style={styles.sideActionText} weight="semiBold">
                뒤로
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.sideAction} />
          )}

          <View style={styles.headerTextWrap}>
            <Text numberOfLines={1} style={styles.headerTitle} weight="bold">
              {title}
            </Text>
            {subtitle ? (
              <Text
                numberOfLines={1}
                style={styles.headerSubtitle}
                weight="regular"
              >
                {subtitle}
              </Text>
            ) : null}
          </View>

          <View style={styles.sideAction} />
        </View>
      </Animated.View>

      <Animated.ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + 16,
            paddingBottom: insets.bottom + 32,
          },
          contentContainerStyle,
        ]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        style={styles.scroll}
      >
        {children}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.negative,
    flex: 1,
  },
  content: {
    gap: 20,
    paddingHorizontal: 20,
  },
  header: {
    backgroundColor: colors.blue_1,
    borderBottomColor: colors.grey_4,
    borderBottomWidth: 1,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 10,
  },
  headerBar: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerSubtitle: {
    color: colors.grey_3,
    fontSize: 12,
    lineHeight: 16,
  },
  headerTextWrap: {
    alignItems: 'center',
    flex: 1,
    gap: 2,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  headerTitle: {
    color: colors.navy_1,
    fontSize: 18,
    lineHeight: 24,
  },
  scroll: {
    backgroundColor: colors.negative,
    flex: 1,
  },
  sideAction: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    minWidth: 52,
  },
  sideActionText: {
    color: colors.primary,
    fontSize: 15,
    lineHeight: 20,
  },
});
