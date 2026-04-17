import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  ButtonVariant,
  CollapsibleHeaderScrollView,
  Text,
  colors,
} from '@workspace/design-system';

export interface AuthWorkspaceScreenProps {
  onGoBack: () => void;
  onOpenLogin: () => void;
  onOpenTerms: () => void;
}

export function AuthWorkspaceScreen({
  onGoBack,
  onOpenLogin,
  onOpenTerms,
}: AuthWorkspaceScreenProps) {
  return (
    <CollapsibleHeaderScrollView
      onBackPress={onGoBack}
      showBackButton
      subtitle="Feature Workspace"
      title="Auth"
    >
      <View style={styles.card}>
        <Text style={styles.eyebrow} weight="semiBold">
          Feature Auth
        </Text>
        <Text style={styles.title} weight="bold">
          auth 패키지 워크스페이스
        </Text>
        <Text lineHeight={24} style={styles.description} weight="regular">
          인증 패키지에서 관리하는 로그인 흐름과 내부 화면 이동을 한 곳에서 빠르게 확인할 수
          있는 개발용 화면입니다.
        </Text>
        <Button
          label="홈으로 돌아가기"
          onPress={onGoBack}
          variant={ButtonVariant.Secondary}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle} weight="bold">
          확인 가능한 화면
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          현재 auth 패키지에는 로그인 화면과 약관 화면이 연결되어 있습니다.
        </Text>
        <Button label="로그인 화면 열기" onPress={onOpenLogin} />
        <Button
          label="약관 화면 열기"
          onPress={onOpenTerms}
          variant={ButtonVariant.Secondary}
        />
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
    gap: 14,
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
    fontSize: 22,
    lineHeight: 28,
  },
  title: {
    color: colors.navy_1,
    fontSize: 30,
    lineHeight: 38,
  },
});
