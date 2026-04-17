import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { assets } from '../../resources/assets';
import { colors } from '../../resources/colors';
import { Button } from '../components/button/Button';
import { Calendar, CalendarMode } from '../components/calendar/Calendar';
import { CollapsibleHeaderScrollView } from '../components/layout/CollapsibleHeaderScrollView';
import { Text } from '../components/text/Text';
import { useAlert } from '../provider/alert/useAlert';
import { Header as BottomSheetHeader } from '../provider/bottomsheet/Header';
import { useBottomSheet } from '../provider/bottomsheet/useBottomSheet';
import { useToast } from '../provider/toast/useToast';

export interface WorkspaceScreenProps {}

function BottomSheetExampleContent({ onShowToast }: { onShowToast: () => void }) {
  return (
    <View style={styles.bottomSheetContent}>
      <Text color={colors.grey_3} lineHeight={22} style={styles.bottomSheetDescription}>
        바텀시트 안에서도 디자인 시스템 버튼과 텍스트를 그대로 사용할 수 있습니다.
      </Text>
      <Button label="토스트 다시 띄우기" onPress={onShowToast} />
    </View>
  );
}

export function WorkspaceScreen({}: WorkspaceScreenProps) {
  const { error, open } = useAlert();
  const { open: openBottomSheet } = useBottomSheet();
  const { show } = useToast();
  const [calendarDates, setCalendarDates] = useState<string[]>([]);

  return (
    <CollapsibleHeaderScrollView
      subtitle="@workspace/design-system"
      title="디자인 시스템"
    >
      <View style={styles.card}>
        <Text style={styles.eyebrow} weight="semiBold">
          DesignSystem Workspace
        </Text>
        <Text style={styles.title} weight="bold">
          공통 컴포넌트와 상호작용 예제 모음
        </Text>
        <Text lineHeight={22} style={styles.description} weight="regular">
          버튼, 텍스트, 이미지, 토스트, 얼럿, 바텀시트처럼 디자인 시스템에서 제공하는 요소를 한 화면에서 확인할 수 있습니다.
        </Text>
        <Text lineHeight={20} style={styles.item} weight="regular">
          Font asset directory: {assets.fonts.path}
        </Text>
        <Text lineHeight={20} style={styles.item} weight="regular">
          Image asset directory: {assets.images.path}
        </Text>
        <Text lineHeight={20} style={styles.item} weight="regular">
          Package entry: @workspace/design-system
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          토스트 예제
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          성공, 에러, 정보 토스트를 공통 API로 호출하는 예제입니다.
        </Text>
        <Button
          label="성공 토스트"
          onPress={() =>
            show({
              message: '성공 토스트 예제입니다.',
            })
          }
        />
        <Button
          label="에러 토스트"
          onPress={() =>
            show({
              message: '에러 토스트 예제입니다.',
              variant: 'error',
            })
          }
        />
        <Button
          label="정보 토스트"
          onPress={() =>
            show({
              message: '정보 토스트 예제입니다.',
              variant: 'info',
            })
          }
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          얼럿 예제
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          공통 얼럿 UI와 에러 처리 흐름을 확인할 수 있는 예제입니다.
        </Text>
        <Button
          label="기본 얼럿"
          onPress={() =>
            open({
              dismissible: true,
              isBadge: true,
              message: '디자인 시스템에서 제공하는 공통 얼럿 예제입니다.',
              title: '디자인 시스템 얼럿',
            })
          }
        />
        <Button label="에러 얼럿" onPress={() => error(new Error('예시 에러 메시지입니다.'))} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          바텀시트 예제
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          공통 바텀시트 API를 사용해 안내성 레이어를 띄우는 예제입니다.
        </Text>
        <Button
          label="바텀시트 열기"
          onPress={() =>
            openBottomSheet({
              header: <BottomSheetHeader>디자인 시스템 바텀시트</BottomSheetHeader>,
              children: (
                <BottomSheetExampleContent
                  onShowToast={() =>
                    show({
                      message: '바텀시트 내부 액션이 실행되었습니다.',
                    })
                  }
                />
              ),
            })
          }
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} weight="bold">
          캘린더 예제
        </Text>
        <Text lineHeight={22} style={styles.sectionDescription} weight="regular">
          날짜 선택과 범위 선택 UI를 디자인 시스템 컴포넌트로 바로 확인할 수 있는 예제입니다.
        </Text>
        <View style={styles.calendarCard}>
          <Calendar
            initialDates={calendarDates}
            maxDate="2026-12-31"
            minDate="2026-01-01"
            mode={CalendarMode.Range}
            onDates={setCalendarDates}
          />
        </View>
        <View style={styles.selectionCard}>
          <Text style={styles.selectionLabel} weight="semiBold">
            현재 선택된 날짜
          </Text>
          <Text lineHeight={22} style={styles.selectionValue} weight="regular">
            {calendarDates.length > 0 ? calendarDates.join(' ~ ') : '아직 선택된 날짜가 없습니다.'}
          </Text>
        </View>
      </View>
    </CollapsibleHeaderScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.negative,
  },
  bottomSheetContent: {
    gap: 16,
    paddingBottom: 12,
  },
  bottomSheetDescription: {
    fontSize: 15,
  },
  card: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 28,
    borderWidth: 1,
    gap: 14,
    padding: 20,
  },
  calendarCard: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 24,
    borderWidth: 1,
    minHeight: 420,
    overflow: 'hidden',
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.navy_1,
    fontSize: 28,
    lineHeight: 34,
  },
  description: {
    color: colors.grey_3,
    fontSize: 15,
    lineHeight: 22,
  },
  item: {
    color: colors.navy_2,
    fontSize: 14,
    lineHeight: 20,
  },
  previewImage: {
    height: 140,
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
  selectionCard: {
    backgroundColor: colors.blue_1,
    borderColor: colors.grey_4,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
    padding: 16,
  },
  selectionLabel: {
    color: colors.navy_2,
    fontSize: 14,
  },
  selectionValue: {
    color: colors.grey_2,
    fontSize: 15,
  },
});
