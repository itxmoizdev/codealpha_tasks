import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { images } from '@/constants/assets';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

type Props = {
  onCalendarPress?: () => void;
};

export function AppHeader({ onCalendarPress }: Props) {
  const router = useRouter();

  const handleCalendar = () => {
    if (onCalendarPress) {
      onCalendarPress();
      return;
    }
    router.push('/calendar');
  };

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open profile"
        style={styles.avatarWrap}
        onPress={() => router.push('/profile')}>
        <Image source={images.avatar} style={styles.avatar} contentFit="cover" />
        <View style={styles.statusDot}>
          <Ionicons name="ellipse" size={scale(10)} color={colors.primary} />
        </View>
      </Pressable>

      <View style={styles.titleWrap}>
        <Text style={styles.greeting}>Hello Linh!</Text>
        <Text style={styles.date}>Thursday, 08 July</Text>
      </View>

      <Pressable style={styles.calendarButton} onPress={handleCalendar}>
        <Ionicons name="calendar-outline" size={scale(24)} color={colors.black} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(24),
    paddingTop: scale(8),
    marginBottom: scale(10),
  },
  avatarWrap: {
    width: scale(58),
    height: scale(58),
    marginRight: scale(22),
  },
  avatar: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
  },
  statusDot: {
    position: 'absolute',
    right: scale(2),
    bottom: scale(2),
    width: scale(16),
    height: scale(16),
    borderRadius: scale(8),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
  },
  greeting: {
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
  calendarButton: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
});
