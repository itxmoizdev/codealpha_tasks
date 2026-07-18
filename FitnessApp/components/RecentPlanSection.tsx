import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { recentPlans } from '@/constants/assets';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

type Props = {
  onSeeAll?: () => void;
};

export function RecentPlanSection({ onSeeAll }: Props) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Recent Plan</Text>
          <Text style={styles.subtitle}>July, 2021</Text>
        </View>
        <Pressable onPress={onSeeAll}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {recentPlans.map((plan) => (
          <View key={plan.label} style={styles.item}>
            <LinearGradient
              colors={[colors.primary, colors.primaryGradientEnd]}
              style={styles.iconBox}>
              <MaterialCommunityIcons name={plan.icon} size={scale(28)} color={colors.white} />
            </LinearGradient>
            <Text style={styles.label}>{plan.label}</Text>
          </View>
        ))}
      </ScrollView>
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
  seeAll: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
  },
  row: {
    gap: scale(16),
    paddingRight: scale(24),
  },
  item: {
    width: scale(80),
    alignItems: 'center',
  },
  iconBox: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: scale(16),
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
    textAlign: 'center',
  },
});
