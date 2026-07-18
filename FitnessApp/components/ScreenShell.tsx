import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/theme';
import { scale } from '@/constants/layout';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  bottomInset?: number;
};

export function ScreenShell({
  children,
  scroll = true,
  bottomInset = scale(120),
}: Props) {
  const insets = useSafeAreaInsets();
  const resolvedBottomInset = bottomInset + Math.max(insets.bottom, scale(10));

  const content = scroll ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.content, { paddingBottom: resolvedBottomInset }]}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, { paddingBottom: resolvedBottomInset, flex: 1 }]}>{children}</View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flexGrow: 1,
  },
});
