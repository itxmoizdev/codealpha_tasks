import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { images } from '@/constants/assets';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

const STATS = [
  { label: 'Workouts', value: '48' },
  { label: 'Calories', value: '12.8k' },
  { label: 'Hours', value: '36' },
];

const INFO = [
  { icon: 'fire' as const, title: 'Goal', value: 'Lose weight · 65 kg' },
  { icon: 'heart-pulse' as const, title: 'Activity Level', value: 'Moderate' },
  { icon: 'trophy-outline' as const, title: 'Plan', value: 'Body Weight · Week 1' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
          onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={scale(24)} color={colors.black} />
        </Pressable>
        <Text style={styles.topTitle}>Profile</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + scale(32) }]}>
        <View style={styles.hero}>
          <Image source={images.avatar} style={styles.avatar} contentFit="cover" />
          <Text style={styles.name}>Linh Nguyen</Text>
          <Text style={styles.email}>linh.nguyen@email.com</Text>
        </View>

        <View style={styles.statsRow}>
          {STATS.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          {INFO.map((item) => (
            <View key={item.title} style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <MaterialCommunityIcons name={item.icon} size={scale(20)} color={colors.primary} />
              </View>
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>{item.title}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
            </View>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          style={styles.editButton}
          onPress={() => router.back()}>
          <Text style={styles.editButtonText}>Done</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  topBar: {
    height: scale(64),
    justifyContent: 'center',
    paddingHorizontal: scale(24),
  },
  backButton: {
    position: 'absolute',
    left: scale(24),
    zIndex: 1,
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  topTitle: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: scale(24),
    paddingTop: scale(8),
  },
  hero: {
    alignItems: 'center',
    marginBottom: scale(28),
  },
  avatar: {
    width: scale(110),
    height: scale(110),
    borderRadius: scale(55),
    marginBottom: scale(16),
    borderWidth: 3,
    borderColor: colors.primaryLight,
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: scale(24),
    lineHeight: scale(34),
    color: colors.black,
  },
  email: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
    marginTop: scale(4),
  },
  statsRow: {
    flexDirection: 'row',
    gap: scale(12),
    marginBottom: scale(28),
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.primaryLight,
    borderRadius: scale(20),
    paddingVertical: scale(16),
    alignItems: 'center',
  },
  statValue: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
  },
  statLabel: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.gray,
    marginTop: scale(4),
  },
  section: {
    marginBottom: scale(28),
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: scale(18),
    lineHeight: scale(28),
    color: colors.black,
    marginBottom: scale(16),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scale(16),
  },
  infoIcon: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(16),
    backgroundColor: colors.grayLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(16),
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.gray,
  },
  infoValue: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
  },
  editButton: {
    height: scale(56),
    borderRadius: scale(16),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButtonText: {
    fontFamily: fonts.bold,
    fontSize: scale(16),
    color: colors.white,
  },
});
