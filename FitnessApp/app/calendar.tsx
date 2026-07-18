import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { CalendarSheet } from '@/components/CalendarSheet';
import { colors } from '@/constants/theme';
import { scale } from '@/constants/layout';

export default function CalendarModalScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Pressable style={styles.overlay} onPress={() => router.back()} />

      <View style={styles.sheetWrap}>
        <View style={styles.calendarTop}>
          <View style={styles.blob} />
        </View>
        <CalendarSheet onClose={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
  },
  sheetWrap: {
    width: '100%',
  },
  calendarTop: {
    height: scale(80),
    backgroundColor: colors.primary,
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    top: scale(-20),
    left: scale(-80),
    width: scale(300),
    height: scale(200),
    opacity: 0.25,
    borderWidth: scale(2),
    borderColor: colors.white,
    borderRadius: scale(120),
  },
});
