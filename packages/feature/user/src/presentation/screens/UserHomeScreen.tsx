import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  CollapsibleHeaderScrollView,
  Text,
  colors,
} from '@workspace/design-system';

export interface UserHomeScreenProps {
  onGoHome?: () => void;
  onRequestAuth: () => void;
}

export function UserHomeScreen({
  onGoHome,
  onRequestAuth,
}: UserHomeScreenProps) {
  return (
    <CollapsibleHeaderScrollView
      onBackPress={onGoHome}
      showBackButton={Boolean(onGoHome)}
      subtitle="Feature User"
      title="User Home"
    >
      <View style={styles.card}>
        <Text style={styles.eyebrow} weight="semiBold">
          User
        </Text>
        <Text style={styles.title} weight="bold">
          user feature 홈 화면
        </Text>
        <Text lineHeight={24} style={styles.description} weight="regular">
          이 화면은 `user` feature package 내부에서 관리됩니다. auth 로그인 성공 후 app이
          이 feature로 전환해주는 교차 feature 이동 예시입니다.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle} weight="bold">
          교차 feature 이동
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          아래 버튼은 user feature가 auth feature를 직접 import 하지 않고, app 루트에 다시
          인증 흐름 진입을 요청하는 예시입니다.
        </Text>
        <Button label="다시 로그인 화면으로 이동" onPress={onRequestAuth} />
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
