import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  ButtonVariant,
  CollapsibleHeaderScrollView,
  Text,
  colors,
} from '@workspace/design-system';

import type { SocialLoginType } from '../../domain/entities/SocialLoginType';

export interface AuthLoginScreenProps {
  isLoading?: boolean;
  onPressTerms: () => void;
  onPressSocial: (type: SocialLoginType) => void;
}

const SOCIAL_BUTTONS: Array<{
  description: string;
  label: string;
  type: SocialLoginType;
  variant: ButtonVariant;
}> = [
  {
    description: 'Apple 계정으로 빠르게 로그인합니다.',
    label: 'Apple로 계속하기',
    type: 'apple',
    variant: ButtonVariant.Primary,
  },
  {
    description: 'Google 계정으로 로그인합니다.',
    label: 'Google로 계속하기',
    type: 'google',
    variant: ButtonVariant.Secondary,
  },
  {
    description: 'Kakao 계정으로 로그인합니다.',
    label: 'Kakao로 계속하기',
    type: 'kakao',
    variant: ButtonVariant.Tertiary,
  },
];

export function AuthLoginScreen({
  isLoading = false,
  onPressTerms,
  onPressSocial,
}: AuthLoginScreenProps) {
  return (
    <CollapsibleHeaderScrollView
      subtitle="Feature Auth"
      title="로그인"
    >
      <View style={styles.heroCard}>
        <Text style={styles.eyebrow} weight="semiBold">
          Auth
        </Text>
        <Text style={styles.title} weight="bold">
          소셜 로그인으로 앱에 진입해보세요
        </Text>
        <Text lineHeight={24} style={styles.description} weight="regular">
          애플, 구글, 카카오 로그인 버튼 예시를 디자인 시스템 컴포넌트로 구성한 화면입니다.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          소셜 로그인
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          현재는 UI 중심 예시이며, 실제 소셜 SDK 연동은 추후 붙일 수 있도록 구조만 준비했습니다.
        </Text>

        {SOCIAL_BUTTONS.map(button => (
          <View key={button.type} style={styles.socialItem}>
            <Button
              disabled={isLoading}
              label={button.label}
              onPress={() => onPressSocial(button.type)}
              variant={button.variant}
            />
            <Text lineHeight={20} style={styles.socialDescription} weight="regular">
              {button.description}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          내부 화면 이동
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          auth feature 내부의 다른 화면으로 이동하는 예시입니다. 이동 후에는 `goBack()`으로
          현재 로그인 화면으로 돌아올 수 있습니다.
        </Text>
        <Button
          disabled={isLoading}
          label="약관 화면 열기"
          onPress={onPressTerms}
          variant={ButtonVariant.Secondary}
        />
      </View>
    </CollapsibleHeaderScrollView>
  );
}

const styles = StyleSheet.create({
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
  heroCard: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 28,
    borderWidth: 1,
    gap: 16,
    padding: 20,
  },
  screen: {
    backgroundColor: colors.negative,
    flex: 1,
  },
  section: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 28,
    borderWidth: 1,
    gap: 14,
    padding: 20,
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
  socialDescription: {
    color: colors.grey_3,
    fontSize: 14,
  },
  socialItem: {
    gap: 8,
  },
  title: {
    color: colors.navy_1,
    fontSize: 30,
    lineHeight: 38,
  },
});
