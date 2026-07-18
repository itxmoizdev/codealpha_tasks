import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';
import { scale } from '@/constants/layout';

type DayKey = '5' | '6' | '7' | '8' | '9' | '10' | '11';

type DayStats = {
  label: string;
  kcal: string;
  distance: string;
  steps: string;
  points: string;
  bars: { fill: number; color: 'black' | 'primary' }[];
};

const DAY_STATS: Record<DayKey, DayStats> = {
  '5': {
    label: 'Mon, 5 Jul',
    kcal: '1 420',
    distance: '5200 m',
    steps: '6420',
    points: '880',
    bars: [
      { fill: 60, color: 'black' },
      { fill: 40, color: 'primary' },
      { fill: 75, color: 'black' },
      { fill: 52, color: 'primary' },
      { fill: 68, color: 'black' },
      { fill: 90, color: 'primary' },
      { fill: 55, color: 'black' },
    ],
  },
  '6': {
    label: 'Tue, 6 Jul',
    kcal: '1 610',
    distance: '6100 m',
    steps: '7210',
    points: '940',
    bars: [
      { fill: 70, color: 'black' },
      { fill: 55, color: 'primary' },
      { fill: 88, color: 'black' },
      { fill: 48, color: 'primary' },
      { fill: 80, color: 'black' },
      { fill: 95, color: 'primary' },
      { fill: 62, color: 'black' },
    ],
  },
  '7': {
    label: 'Wed, 7 Jul',
    kcal: '1 250',
    distance: '4800 m',
    steps: '5940',
    points: '760',
    bars: [
      { fill: 45, color: 'black' },
      { fill: 38, color: 'primary' },
      { fill: 70, color: 'black' },
      { fill: 42, color: 'primary' },
      { fill: 60, color: 'black' },
      { fill: 78, color: 'primary' },
      { fill: 50, color: 'black' },
    ],
  },
  '8': {
    label: 'Today, 8 Jul',
    kcal: '1 883',
    distance: '7580 m',
    steps: '9832',
    points: '1248',
    bars: [
      { fill: 86.227, color: 'black' },
      { fill: 46, color: 'primary' },
      { fill: 110, color: 'black' },
      { fill: 74, color: 'primary' },
      { fill: 100.785, color: 'black' },
      { fill: 132.14, color: 'primary' },
      { fill: 81, color: 'black' },
    ],
  },
  '9': {
    label: 'Fri, 9 Jul',
    kcal: '1 540',
    distance: '6400 m',
    steps: '8120',
    points: '1010',
    bars: [
      { fill: 65, color: 'black' },
      { fill: 50, color: 'primary' },
      { fill: 92, color: 'black' },
      { fill: 58, color: 'primary' },
      { fill: 85, color: 'black' },
      { fill: 110, color: 'primary' },
      { fill: 70, color: 'black' },
    ],
  },
  '10': {
    label: 'Sat, 10 Jul',
    kcal: '2 050',
    distance: '9100 m',
    steps: '11240',
    points: '1380',
    bars: [
      { fill: 95, color: 'black' },
      { fill: 70, color: 'primary' },
      { fill: 120, color: 'black' },
      { fill: 88, color: 'primary' },
      { fill: 105, color: 'black' },
      { fill: 140, color: 'primary' },
      { fill: 90, color: 'black' },
    ],
  },
  '11': {
    label: 'Sun, 11 Jul',
    kcal: '980',
    distance: '3200 m',
    steps: '4100',
    points: '520',
    bars: [
      { fill: 35, color: 'black' },
      { fill: 28, color: 'primary' },
      { fill: 50, color: 'black' },
      { fill: 32, color: 'primary' },
      { fill: 45, color: 'black' },
      { fill: 60, color: 'primary' },
      { fill: 40, color: 'black' },
    ],
  },
};

const DAYS: DayKey[] = ['5', '6', '7', '8', '9', '10', '11'];

type Props = {
  onPressTotal?: () => void;
  onDayChange?: (stats: DayStats) => void;
};

export function StatsOverview({ onPressTotal, onDayChange }: Props) {
  const [selectedDay, setSelectedDay] = useState<DayKey>('8');
  const stats = useMemo(() => DAY_STATS[selectedDay], [selectedDay]);

  const selectDay = (day: DayKey) => {
    setSelectedDay(day);
    onDayChange?.(DAY_STATS[day]);
  };

  return (
    <View style={styles.statsBlock}>
      <View style={styles.daysRow}>
        {DAYS.map((day) => {
          const active = day === selectedDay;
          const label = day === '8' ? stats.label : day;

          if (active) {
            return (
              <Pressable key={day} style={styles.activePill} onPress={() => selectDay(day)}>
                <Text style={styles.activeText}>{day === '8' ? 'Today, 8 Jul' : label}</Text>
              </Pressable>
            );
          }

          return (
            <Pressable key={day} onPress={() => selectDay(day)} hitSlop={8}>
              <Text style={styles.day}>{day}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable onPress={onPressTotal} style={styles.totalPressable}>
        <Text style={styles.totalValue}>{stats.kcal} Kcal</Text>
        <Text style={styles.totalLabel}>Total Kilocalories</Text>
      </Pressable>

      <View style={styles.metricsRow}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{stats.distance}</Text>
          <Text style={styles.metricLabel}>Distance</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{stats.steps}</Text>
          <Text style={styles.metricLabel}>Steps</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{stats.points}</Text>
          <Text style={styles.metricLabel}>Points</Text>
        </View>
      </View>
    </View>
  );
}

export type { DayStats };

const styles = StyleSheet.create({
  daysRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: scale(16),
  },
  day: {
    width: scale(24),
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
    opacity: 0.4,
  },
  activePill: {
    backgroundColor: colors.primaryLight,
    borderRadius: scale(16),
    paddingHorizontal: scale(12),
    paddingVertical: scale(4),
    minWidth: scale(111),
    alignItems: 'center',
  },
  activeText: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
  },
  statsBlock: {
    paddingHorizontal: scale(24),
    marginBottom: scale(8),
  },
  totalPressable: {
    marginBottom: scale(16),
  },
  totalValue: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: scale(36),
    lineHeight: scale(46),
    color: colors.black,
    marginBottom: scale(4),
  },
  totalLabel: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: scale(16),
    lineHeight: scale(26),
    color: colors.gray,
    marginBottom: 0,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    width: scale(109),
    alignItems: 'center',
  },
  metricValue: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
    marginBottom: scale(4),
  },
  metricLabel: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
    opacity: 0.6,
  },
});
