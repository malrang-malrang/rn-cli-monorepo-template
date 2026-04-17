import { forwardRef } from 'react';
import {
  Text as NativeText,
  TextProps as RNTextProps,
  TextStyle,
  StyleProp,
} from 'react-native';

import {
  FontFamilies,
  FontFamily,
  FontFamilyKey,
  FontWeightKey,
} from '../../../resources/fonts';
export { FontFamily, FontFamilies };

export type TextFamily = FontFamilyKey;
export type TextWeight = FontWeightKey;

export type TextProps = RNTextProps & {
  color?: string;
  family?: TextFamily;
  fontSize?: number;
  lineHeight?: number;
  style?: StyleProp<TextStyle>;
  weight?: TextWeight;
};

const DEFAULT_FAMILY: TextFamily = 'pretendard';
const DEFAULT_WEIGHT: TextWeight = 'regular';

function resolveFontFamily(family: TextFamily, weight: TextWeight) {
  const defaultFamilyMap = FontFamily as Record<string, string>;
  const selectedFamily = (FontFamilies[family] ??
    FontFamilies[DEFAULT_FAMILY]) as Record<string, string> | undefined;

  if (!selectedFamily) {
    return defaultFamilyMap[DEFAULT_WEIGHT];
  }

  return (
    selectedFamily[weight] ??
    selectedFamily[DEFAULT_WEIGHT] ??
    Object.values(selectedFamily)[0] ??
    defaultFamilyMap[DEFAULT_WEIGHT]
  );
}

export const Text = forwardRef<NativeText, TextProps>(
  (
    {
      family = DEFAULT_FAMILY,
      weight = DEFAULT_WEIGHT,
      fontSize,
      color,
      lineHeight,
      style,
      children,
      ...rest
    },
    ref,
  ) => {
    const fontFamily = resolveFontFamily(family, weight);

    const baseStyle: TextStyle = {
      fontFamily,
      ...(typeof fontSize === 'number' ? { fontSize } : null),
    };

    const overrideColor: TextStyle | null = color ? { color } : null;
    const overrideLineHeight: TextStyle | null =
      typeof lineHeight === 'number' ? { lineHeight } : null;

    const mergedStyle = Array.isArray(style)
      ? [baseStyle, ...style, overrideColor, overrideLineHeight]
      : [baseStyle, style, overrideColor, overrideLineHeight];

    return (
      <NativeText ref={ref} style={mergedStyle} {...rest}>
        {children}
      </NativeText>
    );
  },
);

Text.displayName = 'Text';
