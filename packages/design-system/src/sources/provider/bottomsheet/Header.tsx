import type { PropsWithChildren } from 'react';
import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { colors } from '../../../resources/colors';
import { Text } from '../../components/text/Text';

export type BottomSheetHeaderProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
}>;

export function Header({ children, style }: BottomSheetHeaderProps) {
  const isTextLike = typeof children === 'string' || typeof children === 'number';

  return (
    <View style={[styles.header, style]}>
      {isTextLike ? (
        <Text color={colors.navy_1} fontSize={22} lineHeight={31} weight="semiBold">
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingBottom: 8,
  },
});
