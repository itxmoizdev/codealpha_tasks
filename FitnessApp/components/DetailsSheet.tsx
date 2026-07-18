import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import Svg, { Path } from 'react-native-svg';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';

import { images } from '@/constants/assets';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

type Period = 'Day' | 'Week' | 'Month';
type Metric = 'steps' | 'calories';

type Props = {
  metric?: Metric;
  onClose?: () => void;
};

type DemoData = {
  periodLabel: string;
  dateLabel: string;
  total: string;
  change: string;
  calories: string;
  time: string;
  kilometers: string;
  chartPath: string;
  chartFill: string;
};

const PERIODS: Period[] = ['Day', 'Week', 'Month'];

const DEMO_DATA: Record<Metric, Record<Period, DemoData>> = {
  calories: {
    Day: {
      periodLabel: 'Today',
      dateLabel: 'Thu, 08 July',
      total: '4 880',
      change: '14%',
      calories: '480',
      time: '24:06',
      kilometers: '4.84',
      chartPath: 'M0 88 C48 72, 96 40, 144 52 S240 24, 288 46 S336 78, 375 58',
      chartFill:
        'M0 88 C48 72, 96 40, 144 52 S240 24, 288 46 S336 78, 375 58 L375 120 L0 120 Z',
    },
    Week: {
      periodLabel: 'This Week',
      dateLabel: '05 – 11 July',
      total: '28 420',
      change: '9%',
      calories: '3 120',
      time: '05:42',
      kilometers: '29.6',
      chartPath: 'M0 70 C40 90, 90 35, 140 55 S210 20, 270 50 S330 75, 375 40',
      chartFill:
        'M0 70 C40 90, 90 35, 140 55 S210 20, 270 50 S330 75, 375 40 L375 120 L0 120 Z',
    },
    Month: {
      periodLabel: 'This Month',
      dateLabel: 'July 2021',
      total: '112 650',
      change: '18%',
      calories: '12 840',
      time: '21:15',
      kilometers: '118.2',
      chartPath: 'M0 95 C55 80, 100 55, 150 70 S220 30, 280 48 S330 85, 375 52',
      chartFill:
        'M0 95 C55 80, 100 55, 150 70 S220 30, 280 48 S330 85, 375 52 L375 120 L0 120 Z',
    },
  },
  steps: {
    Day: {
      periodLabel: 'Today',
      dateLabel: 'Thu, 08 July',
      total: '1 240',
      change: '8%',
      calories: '280',
      time: '00:48',
      kilometers: '0.92',
      chartPath: 'M0 95 C45 85, 95 50, 145 60 S220 30, 285 48 S335 70, 375 55',
      chartFill:
        'M0 95 C45 85, 95 50, 145 60 S220 30, 285 48 S335 70, 375 55 L375 120 L0 120 Z',
    },
    Week: {
      periodLabel: 'This Week',
      dateLabel: '05 – 11 July',
      total: '8 640',
      change: '12%',
      calories: '1 560',
      time: '05:10',
      kilometers: '6.4',
      chartPath: 'M0 80 C50 95, 100 40, 155 58 S230 25, 290 55 S340 70, 375 45',
      chartFill:
        'M0 80 C50 95, 100 40, 155 58 S230 25, 290 55 S340 70, 375 45 L375 120 L0 120 Z',
    },
    Month: {
      periodLabel: 'This Month',
      dateLabel: 'July 2021',
      total: '34 220',
      change: '21%',
      calories: '6 120',
      time: '19:40',
      kilometers: '25.1',
      chartPath: 'M0 100 C60 85, 110 60, 160 75 S230 35, 290 50 S340 78, 375 48',
      chartFill:
        'M0 100 C60 85, 110 60, 160 75 S230 35, 290 50 S340 78, 375 48 L375 120 L0 120 Z',
    },
  },
};

const CHART_WIDTH = Dimensions.get('window').width;

export function DetailsSheet({ metric = 'steps', onClose }: Props) {
  const isSteps = metric === 'steps';
  const [period, setPeriod] = useState<Period>('Day');
  const data = useMemo(() => DEMO_DATA[metric][period], [metric, period]);

  return (
    <View style={styles.sheet}>
      <View style={styles.handle} />

      <View style={styles.metricIcon}>
        <Ionicons
          name={isSteps ? 'footsteps' : 'flame'}
          size={scale(44)}
          color={colors.white}
        />
      </View>

      <Text style={styles.metricTitle}>{isSteps ? 'Steps' : 'Calories'}</Text>
      <Text style={styles.metricSubtitle}>
        {isSteps ? `${data.total} Steps` : `${data.total} Kcal total`}
      </Text>

      <View style={styles.tabs}>
        {PERIODS.map((item) => {
          const active = item === period;
          return (
            <Pressable
              key={item}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={[styles.tab, active && styles.tabActive]}
              onPress={() => setPeriod(item)}>
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{item}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.dateBlock}>
        <Text style={styles.today}>{data.periodLabel}</Text>
        <Text style={styles.fullDate}>{data.dateLabel}</Text>
      </View>

      <View style={styles.chartWrap}>
        <Svg
          width={CHART_WIDTH}
          height={scale(120)}
          viewBox="0 0 375 120"
          preserveAspectRatio="none">
          <Path d={data.chartFill} fill="rgba(255,96,121,0.15)" />
          <Path d={data.chartPath} stroke={colors.primary} strokeWidth={3} fill="none" />
        </Svg>
      </View>

      <View style={styles.statsPad}>
        <Text style={styles.totalValue}>{data.total}</Text>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            {isSteps ? 'Total Steps' : 'Total Kilocalories'}
          </Text>
          <View style={styles.badge}>
            <Ionicons name="caret-up" size={scale(10)} color={colors.white} />
            <Text style={styles.badgeText}>{data.change}</Text>
          </View>
        </View>

        <View style={styles.footerStats}>
          <View style={styles.footerItem}>
            <Text style={styles.footerValue}>{data.calories}</Text>
            <Text style={styles.footerLabel}>Calories</Text>
          </View>
          <View style={styles.footerItem}>
            <Text style={styles.footerValue}>{data.time}</Text>
            <Text style={styles.footerLabel}>Time</Text>
          </View>
          <View style={styles.footerItem}>
            <Text style={styles.footerValue}>{data.kilometers}</Text>
            <Text style={styles.footerLabel}>Kilometers</Text>
          </View>
        </View>
      </View>

      {onClose ? <Pressable style={styles.closeArea} onPress={onClose} /> : null}
    </View>
  );
}

export function ProfileHeader() {
  return (
    <View style={styles.profileHeader}>
      <Image source={images.avatar} style={styles.profileAvatar} contentFit="cover" />
      <View style={styles.profileDot}>
        <Ionicons name="ellipse" size={scale(12)} color={colors.primary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    paddingBottom: scale(32),
    minHeight: scale(640),
    overflow: 'hidden',
  },
  handle: {
    alignSelf: 'center',
    width: scale(48),
    height: scale(5),
    borderRadius: scale(3),
    backgroundColor: colors.grayLight,
    marginTop: scale(12),
    marginBottom: scale(24),
  },
  metricIcon: {
    alignSelf: 'center',
    width: scale(120),
    height: scale(120),
    borderRadius: scale(60),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: scale(16),
  },
  metricTitle: {
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: scale(24),
    lineHeight: scale(34),
    color: colors.black,
    paddingHorizontal: scale(24),
  },
  metricSubtitle: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
    marginBottom: scale(24),
    paddingHorizontal: scale(24),
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.grayLight,
    borderRadius: scale(17),
    padding: scale(4),
    marginBottom: scale(24),
    marginHorizontal: scale(24),
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: scale(6),
    borderRadius: scale(14),
  },
  tabActive: {
    backgroundColor: colors.white,
  },
  tabText: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    color: colors.gray,
  },
  tabTextActive: {
    fontFamily: fonts.bold,
    color: colors.black,
  },
  dateBlock: {
    marginBottom: scale(16),
    paddingHorizontal: scale(24),
  },
  today: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
  },
  fullDate: {
    fontFamily: fonts.bold,
    fontSize: scale(24),
    lineHeight: scale(34),
    color: colors.black,
  },
  chartWrap: {
    width: CHART_WIDTH,
    marginBottom: scale(16),
  },
  statsPad: {
    paddingHorizontal: scale(24),
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: scale(36),
    lineHeight: scale(46),
    color: colors.black,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginBottom: scale(24),
  },
  totalLabel: {
    fontFamily: fonts.regular,
    fontSize: scale(16),
    lineHeight: scale(26),
    color: colors.gray,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.black,
    borderRadius: scale(8),
    paddingHorizontal: scale(8),
    paddingVertical: scale(4),
    gap: scale(4),
  },
  badgeText: {
    fontFamily: fonts.bold,
    fontSize: scale(12),
    color: colors.white,
  },
  footerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerItem: {
    width: scale(109),
  },
  footerValue: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
  },
  footerLabel: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
  },
  closeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: scale(40),
  },
  profileHeader: {
    height: scale(187),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
  },
  profileAvatar: {
    width: scale(95),
    height: scale(95),
    borderRadius: scale(48),
    borderWidth: 3,
    borderColor: colors.white,
  },
  profileDot: {
    position: 'absolute',
    bottom: scale(46),
    right: '36%',
    backgroundColor: colors.white,
    borderRadius: scale(12),
    padding: scale(4),
  },
});
