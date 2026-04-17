import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Image,
  LayoutChangeEvent,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { CalendarList, LocaleConfig } from 'react-native-calendars';

import { colors } from '../../../resources/colors';
import { IMAGES } from '../../../resources/images';
import { Text } from '../text/Text';

LocaleConfig.locales.ko = {
  monthNames: [
    '1월',
    '2월',
    '3월',
    '4월',
    '5월',
    '6월',
    '7월',
    '8월',
    '9월',
    '10월',
    '11월',
    '12월',
  ],
  monthNamesShort: [
    '1월',
    '2월',
    '3월',
    '4월',
    '5월',
    '6월',
    '7월',
    '8월',
    '9월',
    '10월',
    '11월',
    '12월',
  ],
  dayNames: [
    '일요일',
    '월요일',
    '화요일',
    '수요일',
    '목요일',
    '금요일',
    '토요일',
  ],
  dayNamesShort: ['일', '월', '화', '수', '목', '금', '토'],
  today: '오늘',
};
LocaleConfig.defaultLocale = 'ko';

export enum CalendarMode {
  Default,
  Range,
}

export interface MealtingCalendarProps {
  initialDates?: string[];
  maxDate?: string;
  minDate?: string;
  mode: CalendarMode;
  onDates: (dates: string[]) => void;
}

type CalendarDay = {
  dateString: string;
  day: number;
  month: number;
  timestamp: number;
  year: number;
};

type YearMonthHeaderProps = {
  disableNext: boolean;
  disablePrev: boolean;
  onNext: () => void;
  onPrev: () => void;
  visibleMonth: Date;
};

const HIT_SLOP = {
  bottom: 8,
  left: 8,
  right: 8,
  top: 8,
} as const;

const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

const fmtYMD = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const firstDayOfMonth = (value: Date | string) => {
  const date = typeof value === 'string' ? new Date(value) : value;
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

const addMonths = (date: Date, delta: number) =>
  new Date(date.getFullYear(), date.getMonth() + delta, 1);

const compareMonth = (left: Date, right: Date) => {
  if (left.getFullYear() !== right.getFullYear()) {
    return left.getFullYear() < right.getFullYear() ? -1 : 1;
  }

  if (left.getMonth() === right.getMonth()) {
    return 0;
  }

  return left.getMonth() < right.getMonth() ? -1 : 1;
};

const monthsDiffInclusive = (left: Date, right: Date) =>
  (right.getFullYear() - left.getFullYear()) * 12 +
  (right.getMonth() - left.getMonth()) +
  1;

const daysBetween = (start: string, end: string) => {
  const result: string[] = [];
  const cursor = new Date(start);
  const target = new Date(end);

  while (cursor <= target) {
    result.push(fmtYMD(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }

  return result;
};

const pickScrollableDayInMonth = (
  targetMonth: Date,
  minDate?: string,
  maxDate?: string,
) => {
  const year = targetMonth.getFullYear();
  const month = targetMonth.getMonth();
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const minSameMonth =
    minDate && compareMonth(firstDayOfMonth(minDate), first) === 0;
  const maxSameMonth =
    maxDate && compareMonth(firstDayOfMonth(maxDate), first) === 0;

  let minAllowed = 1;
  let maxAllowed = last.getDate();

  if (minSameMonth) {
    minAllowed = Math.max(minAllowed, new Date(minDate).getDate());
  }

  if (maxSameMonth) {
    maxAllowed = Math.min(maxAllowed, new Date(maxDate).getDate());
  }

  if (minAllowed > maxAllowed) {
    minAllowed = maxAllowed;
  }

  const preferred = 15;
  const day = Math.max(minAllowed, Math.min(preferred, maxAllowed));

  return new Date(year, month, day);
};

function YearMonthHeader({
  disableNext,
  disablePrev,
  onNext,
  onPrev,
  visibleMonth,
}: YearMonthHeaderProps) {
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth() + 1;

  return (
    <View style={styles.header}>
      <Text color={colors.navy_3} fontSize={18} weight="semiBold">
        {year}년 {month}월
      </Text>

      <View style={styles.headerActions}>
        <TouchableOpacity
          disabled={disablePrev}
          hitSlop={HIT_SLOP}
          onPress={onPrev}
          style={disablePrev ? styles.disabledArrow : undefined}
        >
          <Image source={IMAGES.chevronleftprimary24} />
        </TouchableOpacity>

        <TouchableOpacity
          disabled={disableNext}
          hitSlop={HIT_SLOP}
          onPress={onNext}
          style={disableNext ? styles.disabledArrow : undefined}
        >
          <Image source={IMAGES.chevronrightprimary24} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function MealtingCalendarComponent({
  initialDates = [],
  maxDate,
  minDate,
  mode,
  onDates,
}: MealtingCalendarProps) {
  const initialStart = initialDates[0];
  const initialEnd =
    initialDates.length > 1
      ? initialDates[initialDates.length - 1]
      : undefined;

  const [start, setStart] = useState<string | undefined>(initialStart);
  const [end, setEnd] = useState<string | undefined>(
    mode === CalendarMode.Range ? initialEnd : undefined,
  );

  useEffect(() => {
    if (mode === CalendarMode.Default && end) {
      setEnd(undefined);
    }
  }, [end, mode]);

  const minMonth = useMemo(
    () => (minDate ? firstDayOfMonth(minDate) : undefined),
    [minDate],
  );
  const maxMonth = useMemo(
    () => (maxDate ? firstDayOfMonth(maxDate) : undefined),
    [maxDate],
  );

  const initialVisibleMonth = useMemo(() => {
    const base = firstDayOfMonth(initialStart ?? new Date());
    let month = base;

    if (minMonth && compareMonth(month, minMonth) < 0) {
      month = minMonth;
    }

    if (maxMonth && compareMonth(month, maxMonth) > 0) {
      month = maxMonth;
    }

    return month;
  }, [initialStart, maxMonth, minMonth]);

  const [visibleMonth, setVisibleMonth] = useState<Date>(initialVisibleMonth);

  const { currentISO, futureScrollRange, pastScrollRange } = useMemo(() => {
    const currentMonth = firstDayOfMonth(visibleMonth);
    const currentDay = pickScrollableDayInMonth(
      currentMonth,
      minDate,
      maxDate,
    );

    let past = 18;
    let future = 18;

    const diff = (left: Date, right: Date) =>
      monthsDiffInclusive(left, right) - 1;

    if (minMonth && maxMonth) {
      past = Math.max(0, diff(minMonth, currentMonth));
      future = Math.max(0, diff(currentMonth, maxMonth));
    } else if (minMonth) {
      past = Math.max(0, diff(minMonth, currentMonth));
      future = 23;
    } else if (maxMonth) {
      past = 23;
      future = Math.max(0, diff(currentMonth, maxMonth));
    }

    return {
      currentISO: fmtYMD(currentDay),
      futureScrollRange: future,
      pastScrollRange: past,
    };
  }, [maxDate, maxMonth, minDate, minMonth, visibleMonth]);

  const onDayPress = useCallback(
    (day: CalendarDay) => {
      const picked = day.dateString;

      if (
        (minDate && cmp(picked, minDate) < 0) ||
        (maxDate && cmp(picked, maxDate) > 0)
      ) {
        return;
      }

      if (mode === CalendarMode.Default) {
        setStart(picked);
        setEnd(undefined);
        return;
      }

      if (!start && !end) {
        setStart(picked);
        return;
      }

      if (start && !end) {
        if (cmp(picked, start) < 0) {
          setEnd(start);
          setStart(picked);
        } else {
          setEnd(picked);
        }

        return;
      }

      setStart(picked);
      setEnd(undefined);
    },
    [end, maxDate, minDate, mode, start],
  );

  useEffect(() => {
    if (!start && !end) {
      return;
    }

    if (mode === CalendarMode.Default) {
      if (start) {
        onDates([start]);
      }

      return;
    }

    if (start && end) {
      const rangeStart = cmp(start, end) <= 0 ? start : end;
      const rangeEnd = cmp(start, end) <= 0 ? end : start;
      onDates([rangeStart, rangeEnd]);
      return;
    }

    if (start && !end) {
      onDates([start]);
    }
  }, [end, mode, onDates, start]);

  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {};
    const backgroundColor = colors.yellow_4;
    const textColor = colors.navy_1;

    if (mode === CalendarMode.Default) {
      if (start) {
        marks[start] = {
          color: backgroundColor,
          endingDay: true,
          startingDay: true,
          textColor,
        };
      }
    } else if (start && end) {
      const rangeStart = cmp(start, end) <= 0 ? start : end;
      const rangeEnd = cmp(start, end) <= 0 ? end : start;
      const days = daysBetween(rangeStart, rangeEnd);

      days.forEach((date, index) => {
        marks[date] = {
          color: backgroundColor,
          endingDay: index === days.length - 1,
          startingDay: index === 0,
          textColor,
        };
      });
    } else if (start && !end) {
      marks[start] = {
        color: backgroundColor,
        endingDay: true,
        startingDay: true,
        textColor,
      };
    }

    const today = fmtYMD(new Date());

    if (minDate && cmp(minDate, today) === 1) {
      const existing = marks[today] ?? {};
      marks[today] = {
        ...existing,
        disableTouchEvent: true,
        disabled: true,
        endingDay: false,
        startingDay: false,
        textColor: colors.grey_3,
      };
    }

    return marks;
  }, [end, minDate, mode, start]);

  const [calendarWidth, setCalendarWidth] = useState<number | null>(null);

  const listKey = useMemo(
    () =>
      `calendar-${calendarWidth ?? 'na'}-${currentISO}-${pastScrollRange}-${futureScrollRange}`,
    [calendarWidth, currentISO, futureScrollRange, pastScrollRange],
  );

  const prevDisabled = !!(
    minMonth && compareMonth(visibleMonth, minMonth) <= 0
  );
  const nextDisabled = !!(
    maxMonth && compareMonth(visibleMonth, maxMonth) >= 0
  );

  const handlePrev = useCallback(() => {
    if (prevDisabled) {
      return;
    }

    const targetMonth = addMonths(visibleMonth, -1);

    if (minMonth && compareMonth(targetMonth, minMonth) < 0) {
      return;
    }

    setVisibleMonth(targetMonth);
  }, [minMonth, prevDisabled, visibleMonth]);

  const handleNext = useCallback(() => {
    if (nextDisabled) {
      return;
    }

    const targetMonth = addMonths(visibleMonth, 1);

    if (maxMonth && compareMonth(targetMonth, maxMonth) > 0) {
      return;
    }

    setVisibleMonth(targetMonth);
  }, [maxMonth, nextDisabled, visibleMonth]);

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const width = event.nativeEvent.layout.width;

      if (typeof width === 'number' && width > 0 && width !== calendarWidth) {
        setCalendarWidth(width);
      }
    },
    [calendarWidth],
  );

  return (
    <View onLayout={handleLayout} style={styles.container}>
      <YearMonthHeader
        disableNext={nextDisabled}
        disablePrev={prevDisabled}
        onNext={handleNext}
        onPrev={handlePrev}
        visibleMonth={visibleMonth}
      />

      {calendarWidth ? (
        <CalendarList
          calendarWidth={calendarWidth}
          current={currentISO}
          disableAllTouchEventsForDisabledDays
          futureScrollRange={futureScrollRange}
          hideArrows
          hideExtraDays={false}
          horizontal
          key={listKey}
          markingType="period"
          markedDates={markedDates}
          maxDate={maxDate}
          minDate={minDate}
          onDayPress={onDayPress}
          onVisibleMonthsChange={(months) => {
            if (!months?.length) {
              return;
            }

            const month = months[months.length - 1];

            if (!month) {
              return;
            }

            setVisibleMonth(new Date(month.year, month.month - 1, 1));
          }}
          pagingEnabled
          pastScrollRange={pastScrollRange}
          renderHeader={() => <View />}
          staticHeader
        />
      ) : null}
    </View>
  );
}

export const Calendar = memo(MealtingCalendarComponent);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  disabledArrow: {
    opacity: 0.3,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 8,
    paddingRight: 16,
  },
  headerActions: {
    alignItems: 'center',
    columnGap: 24,
    flexDirection: 'row',
  },
});

Calendar.displayName = 'Calendar';
