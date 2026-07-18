import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PlanOval } from '@/components/DecorativeShapes';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

type Props = {
  accent?: 'orange' | 'pink';
  onPress?: () => void;
};

export function MyPlanCard({ accent = 'orange', onPress }: Props) {
  const tint = accent === 'orange' ? colors.orangeLight : colors.primaryLight;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Plan</Text>
          <Text style={styles.subtitle}>July, 2021</Text>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open the current workout plan"
        style={[styles.card, { backgroundColor: tint }]}
        onPress={onPress}>
        <View style={styles.cardTop}>
          <View style={styles.iconCircle}>
            <View style={styles.oval}>
              <PlanOval width="100%" height="100%" />
            </View>
            <MaterialCommunityIcons
              name="lightning-bolt"
              size={scale(24)}
              color={colors.white}
              style={styles.energyIcon}
            />
          </View>
          <View style={styles.cardText}>
            <Text style={styles.week}>WEEK 1</Text>
            <Text style={styles.workout}>Body Weight</Text>
            <Text style={styles.progress}>Workout 1 of 5</Text>
          </View>
        </View>

        <View style={styles.nextCard}>
          <Ionicons name="play-forward" size={scale(24)} color={colors.black} style={styles.nextIcon} />
          <View>
            <Text style={styles.nextLabel}>Next exercise</Text>
            <Text style={styles.nextTitle}>Lower Strength</Text>
          </View>
        </View>
      </Pressable>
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
    alignItems: 'flex-start',
    marginBottom: scale(16),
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
  card: {
    borderRadius: scale(24),
    padding: scale(24),
    minHeight: scale(198),
  },
  cardTop: {
    flexDirection: 'row',
    marginBottom: scale(16),
  },
  iconCircle: {
    width: scale(56),
    height: scale(56),
    marginRight: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  oval: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  energyIcon: {},
  cardText: {
    flex: 1,
    paddingTop: scale(2),
  },
  week: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.gray,
    marginBottom: scale(4),
  },
  workout: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
    marginBottom: scale(4),
  },
  progress: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.black,
  },
  nextCard: {
    backgroundColor: colors.white,
    borderRadius: scale(16),
    padding: scale(16),
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(16),
  },
  nextIcon: {},
  nextLabel: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.gray,
  },
  nextTitle: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
  },
});
