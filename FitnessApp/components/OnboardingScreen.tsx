import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BlobOutline, OvalLarge, OvalSmall } from '@/components/DecorativeShapes';
import { images } from '@/constants/assets';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

export function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.blob}>
        <BlobOutline width="100%" height="100%" />
      </View>
      <View style={styles.ovalLarge}>
        <OvalLarge width="100%" height="100%" />
      </View>
      <View style={styles.ovalSmall}>
        <OvalSmall width="100%" height="100%" />
      </View>

      <Text style={styles.title}>Pump House</Text>
      <Text style={styles.subtitle}>
        FIND OUT EXACTLY WHAT DIET & TRAINING WILL WORK SPECIFICALLY FOR YOU
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go to the home overview"
        style={styles.button}
        onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.buttonText}>Next</Text>
      </Pressable>

      <Image source={images.athleticGirl} style={styles.hero} contentFit="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    top: scale(-45),
    left: scale(-120),
    width: scale(500),
    height: scale(500),
    opacity: 0.2,
  },
  ovalLarge: {
    position: 'absolute',
    top: scale(-95),
    right: scale(-40),
    width: scale(220),
    height: scale(220),
    opacity: 0.35,
  },
  ovalSmall: {
    position: 'absolute',
    top: scale(-45),
    right: scale(10),
    width: scale(120),
    height: scale(120),
    opacity: 0.35,
  },
  title: {
    marginTop: scale(120),
    fontFamily: fonts.poppinsBold,
    fontSize: scale(48),
    lineHeight: scale(58),
    color: colors.white,
    textAlign: 'center',
    letterSpacing: -2,
    paddingHorizontal: scale(24),
  },
  subtitle: {
    marginTop: scale(8),
    fontFamily: fonts.poppinsRegular,
    fontSize: scale(12),
    lineHeight: scale(24),
    color: colors.white,
    textAlign: 'center',
    paddingHorizontal: scale(32),
    textTransform: 'uppercase',
  },
  button: {
    marginTop: scale(40),
    width: scale(266),
    height: scale(62),
    borderRadius: scale(16),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  buttonText: {
    fontFamily: fonts.poppinsSemiBold,
    fontSize: scale(17),
    lineHeight: scale(26),
    color: colors.black,
  },
  hero: {
    position: 'absolute',
    bottom: 0,
    width: scale(380),
    height: scale(420),
  },
});
