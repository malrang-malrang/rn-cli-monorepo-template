import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  Button,
  CollapsibleHeaderScrollView,
  Text,
  colors,
} from '@workspace/design-system';
import type { AuthStackParamList } from '../navigation/authRoutes';

type Props = NativeStackScreenProps<AuthStackParamList, 'AuthTerms'>;

export function AuthTermsScreen({ navigation }: Props) {
  return (
    <CollapsibleHeaderScrollView
      onBackPress={() => navigation.goBack()}
      showBackButton
      subtitle="Feature Auth"
      title="약관"
    >
      <View style={styles.card}>
        <Text style={styles.eyebrow} weight="semiBold">
          Auth
        </Text>
        <Text style={styles.title} weight="bold">
          약관 화면 예시
        </Text>
        <Text lineHeight={24} style={styles.description} weight="regular">
          이 화면은 auth feature 내부 navigator에 포함된 화면입니다. 같은 feature 안에서는
          `navigation.navigate()` 와 `navigation.goBack()` 을 직접 사용할 수 있습니다.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle} weight="bold">
          goBack 예시
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          아래 버튼을 누르면 auth 로그인 화면으로 다시 돌아갑니다.
        </Text>
        <Button label="이전 화면으로 돌아가기" onPress={() => navigation.goBack()} />
      </View>
    </CollapsibleHeaderScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 28,
    borderWidth: 1,
    gap: 16,
    padding: 20,
  },
  content: {
    gap: 20,
    paddingHorizontal: 20,
  },
  description: {
    color: colors.grey_3,
    fontSize: 16,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  screen: {
    backgroundColor: colors.negative,
    flex: 1,
  },
  sectionDescription: {
    color: colors.grey_3,
    fontSize: 15,
  },
  sectionTitle: {
    color: colors.navy_1,
    fontSize: 24,
    lineHeight: 30,
  },
  title: {
    color: colors.navy_1,
    fontSize: 30,
    lineHeight: 38,
  },
});
