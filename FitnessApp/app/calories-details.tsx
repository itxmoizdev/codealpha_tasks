import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActivityBarChart } from '@/components/ActivityBarChart';
import { ActivityCards } from '@/components/ActivityCards';
import { DetailsSheet, ProfileHeader } from '@/components/DetailsSheet';
import { StatsOverview } from '@/components/StatsOverview';
import { colors, fonts } from '@/constants/theme';
import { scale } from '@/constants/layout';

export default function CaloriesDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView
        pointerEvents="none"
        style={{ paddingTop: insets.top }}
        contentContainerStyle={styles.bgContent}>
        <ProfileHeader />
        <View style={styles.activitiesHeader}>
          <Text style={styles.activitiesDate}>Today, 8 Jul</Text>
          <Text style={styles.activitiesTitle}>Your Activities</Text>
        </View>
        <StatsOverview />
        <ActivityBarChart />
        <ActivityCards />
      </ScrollView>

      <Pressable style={styles.overlay} onPress={() => router.back()} />

      <View style={styles.sheetWrap}>
        <DetailsSheet metric="calories" onClose={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  bgContent: {
    paddingBottom: scale(700),
  },
  activitiesHeader: {
    paddingHorizontal: scale(24),
    marginTop: scale(16),
    marginBottom: scale(8),
  },
  activitiesDate: {
    fontFamily: fonts.regular,
    fontSize: scale(16),
    lineHeight: scale(26),
    color: colors.gray,
  },
  activitiesTitle: {
    fontFamily: fonts.bold,
    fontSize: scale(24),
    lineHeight: scale(34),
    color: colors.black,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.overlay,
  },
  sheetWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});
