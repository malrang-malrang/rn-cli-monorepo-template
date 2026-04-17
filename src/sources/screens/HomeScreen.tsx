import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  ButtonVariant,
  CollapsibleHeaderScrollView,
  colors,
  Text,
} from '@workspace/design-system';
import { useAlert } from '@workspace/design-system';
import { HomeScreenProps } from '../navigation/AppNavigator';
import { useAuth } from '../hooks/useAuth';

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { open } = useAlert();
  const { checkAppVersion } = useAuth();

  return (
    <CollapsibleHeaderScrollView
      subtitle="Dev Workspace"
      title="홈"
    >
      <View style={styles.card}>
        <Text style={styles.eyebrow} weight="semiBold">
          앱 홈
        </Text>
        <Text lineHeight={38} style={styles.title} weight="bold">
          워크스페이스 진입 화면
        </Text>
        <Text lineHeight={24} style={styles.description} weight="regular">
          디자인 시스템 예제와 인증/버전 기능을 빠르게 확인할 수 있는 시작 화면입니다.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          인증/버전 기능
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          `useAuth()` 훅으로 feature auth 내부 기능을 화면에서 바로 호출하는 예제입니다.
        </Text>
        <Button
          label="앱 버전 체크 실행"
          onPress={async () => {
            try {
              const result = await checkAppVersion({
                currentVersion: '1.0.0',
                storeRedirect: {
                  androidUrl: 'market://details?id=com.example.app',
                  iosUrl: 'https://apps.apple.com/app/example-app/id123456789',
                  fallbackUrl: 'https://play.google.com/store/apps/details?id=com.example.app',
                },
              });

              open({
                dismissible: true,
                message: `latest=${result.appVersion.latestVersion}\nforceUpdate=${String(result.requiresForceUpdate)}\nstoreOpened=${String(
                  result.didOpenStore,
                )}`,
                title: '버전 체크 결과',
              });
            } catch (error) {
              open({
                dismissible: true,
                message: error instanceof Error ? error.message : '버전 체크 중 오류가 발생했습니다.',
                title: '버전 체크 실패',
              });
            }
          }}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          패키지 워크스페이스
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          각 패키지가 제공하는 화면과 흐름을 개발 중에 빠르게 확인할 수 있는 진입 섹션입니다.
        </Text>
        {__DEV__ ? (
          <>
            <Button
              label="디자인 시스템 워크스페이스 열기"
              onPress={() => navigation.navigate('Workspace')}
            />
            <Button
              label="auth 워크스페이스 열기"
              onPress={() => navigation.navigate('AuthWorkspace')}
              variant={ButtonVariant.Secondary}
            />
            <Button
              label="user 워크스페이스 열기"
              onPress={() => navigation.navigate('UserWorkspace')}
              variant={ButtonVariant.Secondary}
            />
          </>
        ) : (
          <Text style={styles.disabledMessage} weight="medium">
            개발 환경에서만 사용할 수 있습니다.
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          앱 진입
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          개발용 시작 화면을 건너뛰고 `Auth -&gt; Main -&gt; UserTab` 흐름으로 진입합니다.
        </Text>
        <Button label="앱 진입하기" onPress={() => navigation.replace('Entry')} />
      </View>
    </CollapsibleHeaderScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.negative,
  },
  card: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 28,
    borderWidth: 1,
    gap: 16,
    padding: 20,
  },
  disabledMessage: {
    color: colors.grey_3,
    fontSize: 14,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.navy_1,
    fontSize: 30,
    lineHeight: 38,
  },
  description: {
    color: colors.grey_3,
    fontSize: 16,
    lineHeight: 24,
  },
  section: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 28,
    borderWidth: 1,
    gap: 12,
    padding: 20,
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
});
