import { StyleSheet, Text, View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { CalendarSheet } from '@/components/CalendarSheet';
import { ScreenShell } from '@/components/ScreenShell';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <ScreenShell>
      <AppHeader />
      <View style={styles.intro}>
        <Text style={styles.title}>Your Schedule</Text>
        <Text style={styles.subtitle}>Plan workouts and track your week</Text>
      </View>
      <View style={styles.calendarWrap}>
        <CalendarSheet />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  intro: {
    paddingHorizontal: scale(24),
    marginBottom: scale(8),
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
  calendarWrap: {
    marginTop: scale(8),
  },
});
