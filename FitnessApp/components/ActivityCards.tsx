import { useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { activityCards } from '@/constants/assets';
import { TooltipBase } from '@/components/DecorativeShapes';
import { scale } from '@/constants/layout';
import { colors, fonts } from '@/constants/theme';

type Props = {
  onSelectCard?: (label: string) => void;
};

export function ActivityCards({ onSelectCard }: Props) {
  const [selected, setSelected] = useState(activityCards[0].label);
  const activeCard = activityCards.find((card) => card.label === selected) ?? activityCards[0];

  return (
    <View style={styles.wrap}>
      <View style={styles.badgeRow}>
        <View style={styles.badge}>
          <View style={styles.badgeBase}>
            <TooltipBase width="100%" height="100%" />
          </View>
          <View style={styles.badgeContent}>
            <MaterialCommunityIcons
              name={activeCard.icon}
              size={scale(18)}
              color={colors.white}
            />
            <View>
              <Text style={styles.badgeLabel}>{activeCard.label}</Text>
              <Text style={styles.badgeValue}>{activeCard.kcal} Kcal</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
        style={styles.container}>
        {activityCards.map((card) => {
          const isActive = card.label === selected;
          return (
            <Pressable
              key={card.label}
              style={[styles.card, isActive && styles.cardActive]}
              onPress={() => {
                if (selected === card.label) {
                  onSelectCard?.(card.label);
                  return;
                }
                setSelected(card.label);
              }}>
              <MaterialCommunityIcons
                name={card.icon}
                size={scale(24)}
                color={isActive ? colors.white : colors.black}
                style={styles.icon}
              />
              <View style={styles.valueRow}>
                <Text style={[styles.kcalValue, isActive && styles.textLight]}>{card.kcal}</Text>
                <Text style={[styles.kcalUnit, isActive && styles.textLightMuted]}>Kcal</Text>
              </View>
              <Text style={[styles.label, isActive && styles.textLightMuted]}>{card.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: scale(20),
  },
  badgeRow: {
    paddingHorizontal: scale(24),
    marginBottom: scale(8),
  },
  badge: {
    width: scale(128),
    height: scale(48),
  },
  badgeBase: {
    ...StyleSheet.absoluteFillObject,
  },
  badgeContent: {
    flex: 1,
    paddingHorizontal: scale(14),
    paddingVertical: scale(8),
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
  },
  badgeLabel: {
    fontFamily: fonts.regular,
    fontSize: scale(11),
    lineHeight: scale(14),
    color: colors.gray,
  },
  badgeValue: {
    fontFamily: fonts.bold,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.white,
  },
  container: {},
  row: {
    paddingHorizontal: scale(24),
    paddingBottom: scale(4),
    gap: scale(12),
  },
  card: {
    width: scale(112),
    height: scale(112),
    borderRadius: scale(24),
    backgroundColor: colors.white,
    padding: scale(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardActive: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    marginBottom: scale(6),
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: scale(4),
    marginBottom: scale(2),
  },
  kcalValue: {
    fontFamily: fonts.bold,
    fontSize: scale(16),
    lineHeight: scale(26),
    color: colors.black,
  },
  kcalUnit: {
    fontFamily: fonts.regular,
    fontSize: scale(12),
    lineHeight: scale(16),
    color: colors.black,
    marginBottom: scale(2),
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.black,
    opacity: 0.6,
  },
  textLight: {
    color: colors.white,
  },
  textLightMuted: {
    color: colors.white,
    opacity: 0.6,
  },
});
