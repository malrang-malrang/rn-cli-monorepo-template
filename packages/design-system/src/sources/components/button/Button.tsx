import React, { memo, useCallback } from 'react';
import { GestureResponderEvent, Image, ImageSourcePropType, StyleSheet, StyleProp, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

import { colors } from '../../../resources/colors';
import { useThrottledCallback } from '../../hooks/useThrottle';
import { Text } from '../text/Text';

export enum ButtonVariant {
  Primary = 'Primary',
  Secondary = 'Secondary',
  Tertiary = 'Tertiary',
  Danger = 'Danger',
  Negative = 'Negative',
}

export interface ButtonProps {
  disabled?: boolean;
  image?: ImageSourcePropType;
  isThrottle?: boolean;
  label?: string;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  title?: string;
  variant?: ButtonVariant;
}

function getColorsByVariant(variant: ButtonVariant) {
  switch (variant) {
    case ButtonVariant.Secondary:
      return {
        buttonStyle: styles.secondaryButton,
        textStyle: styles.secondaryText,
      };
    case ButtonVariant.Tertiary:
      return {
        buttonStyle: styles.tertiaryButton,
        textStyle: styles.tertiaryText,
      };
    case ButtonVariant.Danger:
      return {
        buttonStyle: styles.dangerButton,
        textStyle: styles.dangerText,
      };
    case ButtonVariant.Negative:
      return {
        buttonStyle: styles.negativeButton,
        textStyle: styles.negativeText,
      };
    case ButtonVariant.Primary:
    default:
      return {
        buttonStyle: styles.primaryButton,
        textStyle: styles.primaryText,
      };
  }
}

function ButtonComponent({
  disabled = false,
  image,
  isThrottle = true,
  label,
  onPress,
  style,
  textStyle,
  title,
  variant = ButtonVariant.Primary,
}: ButtonProps) {
  const buttonTitle = title ?? label ?? '';
  const { buttonStyle, textStyle: variantTextStyle } = getColorsByVariant(variant);

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      onPress?.(event);
    },
    [onPress],
  );

  const throttledOnPress = useThrottledCallback(handlePress, 500);

  return (
    <TouchableOpacity
      activeOpacity={disabled ? 1 : 0.7}
      disabled={disabled}
      onPress={isThrottle ? throttledOnPress : handlePress}
      style={[
        styles.button,
        buttonStyle,
        disabled ? styles.disabledButton : null,
        style,
      ]}
    >
      {image ? <Image resizeMode="contain" source={image} style={styles.image} /> : null}
      <Text fontSize={17} numberOfLines={1} style={[styles.label, variantTextStyle, textStyle]} weight="semiBold">
        {buttonTitle}
      </Text>
    </TouchableOpacity>
  );
}

export const Button = memo(ButtonComponent);

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: 16,
  },
  dangerButton: {
    backgroundColor: colors.red_1,
  },
  dangerText: {
    color: colors.blue_1,
  },
  disabledButton: {
    opacity: 0.5,
  },
  image: {
    height: 20,
    width: 20,
  },
  label: {
    flexShrink: 1,
  },
  negativeButton: {
    backgroundColor: colors.negative,
  },
  negativeText: {
    color: colors.navy_2,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  primaryText: {
    color: colors.blue_1,
  },
  secondaryButton: {
    backgroundColor: colors.secondary,
  },
  secondaryText: {
    color: colors.navy_1,
  },
  tertiaryButton: {
    backgroundColor: colors.yellow_4,
  },
  tertiaryText: {
    color: colors.primary,
  },
});

Button.displayName = 'Button';
