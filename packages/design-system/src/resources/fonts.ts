// AUTO-GENERATED FILE. DO NOT EDIT.
// Run: yarn fonts

export const FontFamilies = {
  pretendard: {
    black: 'Pretendard-Black',
    bold: 'Pretendard-Bold',
    extraBold: 'Pretendard-ExtraBold',
    extraLight: 'Pretendard-ExtraLight',
    light: 'Pretendard-Light',
    medium: 'Pretendard-Medium',
    regular: 'Pretendard-Regular',
    semiBold: 'Pretendard-SemiBold',
    thin: 'Pretendard-Thin',
  },
  scoredream: {
    black: 'S-CoreDream-Black',
    bold: 'S-CoreDream-Bold',
    extraBold: 'S-CoreDream-ExtraBold',
    extraLight: 'S-CoreDream-ExtraLight',
    heavy: 'S-CoreDream-Heavy',
    light: 'S-CoreDream-Light',
    medium: 'S-CoreDream-Medium',
    regular: 'S-CoreDream-Regular',
    thin: 'S-CoreDream-Thin',
  },
} as const;

export const FontFamily = FontFamilies.pretendard ?? {};

export type FontFamilyKey = keyof typeof FontFamilies;

export type FontWeightKey = 'black' | 'bold' | 'extraBold' | 'extraLight' | 'heavy' | 'light' | 'medium' | 'regular' | 'semiBold' | 'thin';

export const fonts = {
  families: FontFamilies,
  familyNames: FontFamily,
  family: {
    body: FontFamily.regular,
    heading: FontFamily.bold,
    mono: FontFamily.medium,
  },
  body: FontFamily.regular,
  heading: FontFamily.bold,
  mono: FontFamily.medium,
  weights: {
    black: 'black',
    bold: 'bold',
    extraBold: 'extraBold',
    extraLight: 'extraLight',
    heavy: 'heavy',
    light: 'light',
    medium: 'medium',
    regular: 'regular',
    semiBold: 'semiBold',
    thin: 'thin',
  },
  defaultFamily: 'pretendard',
} as const;
