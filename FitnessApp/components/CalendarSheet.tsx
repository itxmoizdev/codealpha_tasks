import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYS = Array.from({ length: 35 }, (_, i) => i + 1);

type Props = {
  onClose?: () => void;
};

export function CalendarSheet({ onClose }: Props) {
  return (
    <View style={styles.sheet}>
      <View style={styles.handle} />
      <View style={styles.header}>
        {onClose ? (
          <Pressable style={styles.backButton} onPress={onClose}>
            <Ionicons name="chevron-back" size={scale(24)} color={colors.black} />
          </Pressable>
        ) : null}
        <View style={styles.headerText}>
          <Text style={styles.weekday}>Thursday</Text>
          <Text style={styles.date}>08 July</Text>
        </View>
      </View>

      <View style={styles.weekRow}>
        {WEEKDAYS.map((day) => (
          <Text key={day} style={styles.weekLabel}>
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.daysGrid}>
        {DAYS.map((day) => {
          const isActive = day === 8;
          return (
            <View key={day} style={[styles.dayCell, isActive && styles.dayCellActive]}>
              <Text style={[styles.dayText, isActive && styles.dayTextActive]}>{day}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    paddingHorizontal: scale(24),
    paddingBottom: scale(24),
    minHeight: scale(442),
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(32),
  },
  backButton: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginRight: scale(24),
  },
  headerText: {
    flex: 1,
  },
  weekday: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
  },
  date: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: scale(16),
  },
  weekLabel: {
    width: scale(40),
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: scale(12),
    color: colors.gray,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCellActive: {
    backgroundColor: colors.primary,
    borderRadius: scale(16),
  },
  dayText: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    color: colors.black,
  },
  dayTextActive: {
    fontFamily: fonts.bold,
    color: colors.white,
  },
});
