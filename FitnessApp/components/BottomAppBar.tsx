import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts } from '@/constants/theme';
import { scale } from '@/constants/layout';

type TabKey = 'index' | 'explore' | 'workout' | 'today' | 'plans';

export function BottomAppBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const activeRoute = state.routes[state.index]?.name as TabKey;

  const goTo = (routeName: TabKey) => {
    const route = state.routes.find((item) => item.name === routeName);
    if (!route) return;

    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented && activeRoute !== routeName) {
      navigation.navigate(routeName);
    }
  };

  return (
    <View style={[styles.container, { height: scale(88) + Math.max(insets.bottom, scale(17)) }]}>
      <View style={styles.bar}>
        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: activeRoute === 'index' }}
          accessibilityLabel="Home"
          style={styles.tab}
          onPress={() => goTo('index')}>
          {activeRoute === 'index' ? <View style={styles.dot} /> : <View style={styles.dotSpacer} />}
          <Text style={[styles.homeLabel, activeRoute === 'index' && styles.homeLabelActive]}>
            Home
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: activeRoute === 'explore' }}
          accessibilityLabel="Explore schedule"
          style={styles.iconTab}
          onPress={() => goTo('explore')}>
          <Ionicons
            name="location-outline"
            size={scale(24)}
            color={activeRoute === 'explore' ? colors.black : colors.gray}
          />
        </Pressable>

        <View style={styles.playWrap}>
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: activeRoute === 'workout' }}
            accessibilityLabel="Start workout"
            style={[styles.playButton, activeRoute === 'workout' && styles.playButtonActive]}
            onPress={() => goTo('workout')}>
            <Ionicons name="play" size={scale(18)} color={colors.white} style={styles.playIcon} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: activeRoute === 'today' }}
          accessibilityLabel="Today information"
          style={styles.iconTab}
          onPress={() => goTo('today')}>
          <MaterialCommunityIcons
            name="heart-outline"
            size={scale(24)}
            color={activeRoute === 'today' ? colors.black : colors.gray}
          />
        </Pressable>

        <Pressable
          accessibilityRole="tab"
          accessibilityState={{ selected: activeRoute === 'plans' }}
          accessibilityLabel="My plans"
          style={styles.iconTab}
          onPress={() => goTo('plans')}>
          <MaterialCommunityIcons
            name="medal-outline"
            size={scale(24)}
            color={activeRoute === 'plans' ? colors.black : colors.gray}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 0,
  },
  bar: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: scale(20),
    paddingBottom: scale(12),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: {
    width: scale(60),
    marginLeft: scale(20),
    alignItems: 'center',
    justifyContent: 'center',
    height: scale(48),
  },
  dot: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: colors.primary,
    marginBottom: scale(4),
  },
  dotSpacer: {
    width: scale(6),
    height: scale(6),
    marginBottom: scale(4),
  },
  homeLabel: {
    fontFamily: fonts.bold,
    fontSize: scale(14),
    lineHeight: scale(24),
    color: colors.gray,
  },
  homeLabelActive: {
    color: colors.black,
  },
  iconTab: {
    width: scale(60),
    alignItems: 'center',
    justifyContent: 'center',
    height: scale(48),
    marginLeft: scale(5),
  },
  playWrap: {
    width: scale(65),
    alignItems: 'center',
    marginLeft: scale(10),
    marginTop: scale(-18),
  },
  playButton: {
    width: scale(65),
    height: scale(65),
    borderRadius: scale(40),
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonActive: {
    backgroundColor: colors.primary,
  },
  playIcon: {
    marginLeft: scale(3),
  },
});
