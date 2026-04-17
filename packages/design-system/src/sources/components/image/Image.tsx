import React from 'react';
import {
  Image as NativeImage,
  ImageProps as NativeImageProps,
  StyleSheet,
  View,
} from 'react-native';

import { colors } from '../../../resources/colors';
import { Text } from '../text/Text';

export interface ImageProps extends NativeImageProps {
  fallbackLabel?: string;
}

export function Image({
  fallbackLabel = 'Image',
  source,
  style,
  ...props
}: ImageProps) {
  if (source) {
    return (
      <NativeImage {...props} source={source} style={[styles.image, style]} />
    );
  }

  return (
    <View style={[styles.placeholder, style]}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{fallbackLabel}</Text>
      </View>
      <Text style={styles.placeholderText}>DesignSystem image slot</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 24,
    height: '100%',
    width: '100%',
  },
  placeholder: {
    alignItems: 'center',
    backgroundColor: colors.negative,
    borderColor: colors.grey_4,
    borderRadius: 24,
    borderWidth: 1,
    gap: 12,
    height: '100%',
    justifyContent: 'center',
    overflow: 'hidden',
    width: '100%',
  },
  badge: {
    backgroundColor: colors.yellow_4,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  placeholderText: {
    color: colors.grey_3,
    fontSize: 14,
  },
});
