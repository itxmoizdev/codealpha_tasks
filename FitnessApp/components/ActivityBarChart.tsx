import { StyleSheet, View } from 'react-native';

import { chartBars } from '@/constants/assets';
import { colors } from '@/constants/theme';
import { scale } from '@/constants/layout';

const BAR_HEIGHT = scale(146);
const BAR_WIDTH = scale(16);
const TRACK_WIDTH = scale(145.578);

type Bar = {
  fill: number;
  color: 'black' | 'primary';
};

type Props = {
  bars?: Bar[];
};

export function ActivityBarChart({ bars = chartBars }: Props) {
  return (
    <View style={styles.container}>
      {bars.map((bar, index) => {
        const fillWidth = scale(Math.min(bar.fill, TRACK_WIDTH));
        const color = bar.color === 'primary' ? colors.primary : colors.black;

        return (
          <View key={index} style={styles.barColumn}>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: fillWidth, backgroundColor: color }]} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: scale(24),
    height: BAR_HEIGHT,
    marginBottom: scale(12),
  },
  barColumn: {
    width: BAR_WIDTH,
    height: BAR_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  barTrack: {
    width: BAR_WIDTH,
    height: TRACK_WIDTH,
    backgroundColor: colors.grayLight,
    borderRadius: scale(60),
    transform: [{ rotate: '90deg' }],
    overflow: 'hidden',
    justifyContent: 'flex-start',
  },
  barFill: {
    height: BAR_WIDTH,
    borderRadius: scale(60),
  },
});
