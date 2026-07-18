import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

export function TodayInfoGrid() {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Today&apos;s Information</Text>
          <Text style={styles.subtitle}>July, 2021</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <View style={styles.leftColumn}>
          <View style={styles.smallCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Calories</Text>
              <Ionicons name="flame" size={scale(16)} color={colors.primary} />
            </View>
            <Text style={styles.cardValue}>620.68</Text>
            <Text style={styles.cardUnit}>Kcal</Text>
          </View>

          <View style={styles.smallCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Steps</Text>
              <MaterialCommunityIcons name="shoe-print" size={scale(20)} color={colors.black} />
            </View>
            <Text style={styles.cardValue}>1 240</Text>
            <Text style={styles.cardUnit}>Steps</Text>
          </View>
        </View>

        <View style={styles.tallCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Heart</Text>
            <Ionicons name="heart" size={scale(20)} color={colors.primary} />
          </View>
          <Text style={styles.cardValue}>74</Text>
          <Text style={styles.cardUnit}>bpm</Text>
          <Svg
            width="100%"
            height={scale(100)}
            viewBox="0 0 156 80"
            preserveAspectRatio="none"
            style={styles.heartChart}>
            <Path
              d="M0 60 C20 20, 40 70, 60 40 S100 10, 120 50 S140 30, 156 45"
              stroke={colors.primary}
              strokeWidth={2}
              fill="none"
            />
          </Svg>
        </View>
      </View>

      <View style={styles.bottomCard}>
        <View style={styles.bottomIcon}>
          <MaterialCommunityIcons name="run-fast" size={scale(24)} color={colors.white} />
        </View>
        <View>
          <Text style={styles.bottomTitle}>Morning Run</Text>
          <Text style={styles.bottomSubtitle}>Completed · 35 min</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: scale(24),
    marginBottom: scale(24),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: scale(24),
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
    marginTop: scale(4),
  },
  grid: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: scale(15),
    marginBottom: scale(24),
  },
  leftColumn: {
    flex: 1,
    gap: scale(15),
  },
  smallCard: {
    flex: 1,
    minHeight: scale(118),
    backgroundColor: colors.white,
    borderRadius: scale(24),
    padding: scale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tallCard: {
    flex: 1,
    minHeight: scale(252),
    backgroundColor: colors.white,
    borderRadius: scale(24),
    padding: scale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scale(16),
  },
  cardTitle: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
  },
  cardValue: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
  },
  cardUnit: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.gray,
    marginTop: scale(4),
  },
  heartChart: {
    marginTop: 'auto',
  },
  bottomCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: scale(24),
    padding: scale(16),
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(16),
  },
  bottomIcon: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(24),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomTitle: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
  },
  bottomSubtitle: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.gray,
  },
});
