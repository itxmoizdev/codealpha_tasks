import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EllipseBg } from '@/components/DecorativeShapes';
import { images } from '@/constants/assets';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

type Props = {
  onPress?: () => void;
};

export function HeroCard({ onPress }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <View style={styles.circleAccent}>
          <EllipseBg width="100%" height="100%" />
        </View>
        <Text style={styles.date}>Today, 8 Jul</Text>
        <Text style={styles.kcal}>1 883 Kcal</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Track your activity"
          style={styles.pill}
          onPress={onPress}>
          <Text style={styles.pillText}>Track your activity</Text>
        </Pressable>
        <Image source={images.athleticGirl} style={styles.heroImage} contentFit="cover" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: scale(14),
    marginBottom: scale(16),
  },
  card: {
    height: scale(236),
    borderRadius: scale(18),
    backgroundColor: colors.primary,
    overflow: 'hidden',
    paddingHorizontal: scale(24),
    paddingTop: scale(28),
  },
  circleAccent: {
    position: 'absolute',
    left: scale(-30),
    top: scale(80),
    width: scale(221),
    height: scale(221),
    opacity: 0.7,
  },
  date: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(22),
    color: colors.white,
    opacity: 0.9,
  },
  kcal: {
    fontFamily: fonts.bold,
    fontSize: scale(36),
    lineHeight: scale(46),
    color: colors.white,
    marginTop: scale(4),
    marginBottom: scale(12),
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: scale(15),
    paddingHorizontal: scale(12),
    paddingVertical: scale(6),
  },
  pillText: {
    fontFamily: fonts.medium,
    fontSize: scale(10),
    color: colors.primary,
  },
  heroImage: {
    position: 'absolute',
    right: scale(-40),
    bottom: scale(-20),
    width: scale(240),
    height: scale(220),
  },
});
