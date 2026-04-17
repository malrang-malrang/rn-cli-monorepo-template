import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  ButtonVariant,
  CollapsibleHeaderScrollView,
  Text,
  colors,
} from '@workspace/design-system';

export interface UserWorkspaceScreenProps {
  onGoBack: () => void;
  onOpenUserHome: () => void;
}

export function UserWorkspaceScreen({
  onGoBack,
  onOpenUserHome,
}: UserWorkspaceScreenProps) {
  return (
    <CollapsibleHeaderScrollView
      onBackPress={onGoBack}
      showBackButton
      subtitle="Feature Workspace"
      title="User"
    >
      <View style={styles.card}>
        <Text style={styles.eyebrow} weight="semiBold">
          Feature User
        </Text>
        <Text style={styles.title} weight="bold">
          user 패키지 워크스페이스
        </Text>
        <Text lineHeight={24} style={styles.description} weight="regular">
          user 패키지에서 관리하는 홈 화면과 이후 추가될 사용자 관련 흐름을 점검하는
          개발용 화면입니다.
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
          현재는 user 홈 화면 예시가 연결되어 있으며, 추후 profile, setting 같은 화면을 여기에
          계속 추가할 수 있습니다.
        </Text>
        <Button label="user 홈 화면 열기" onPress={onOpenUserHome} />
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
