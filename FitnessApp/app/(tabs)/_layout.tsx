import { Tabs } from 'expo-router';

import { BottomAppBar } from '@/components/BottomAppBar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomAppBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'none',
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="workout" options={{ title: 'Workout' }} />
      <Tabs.Screen name="today" options={{ title: 'Today' }} />
      <Tabs.Screen name="plans" options={{ title: 'Plans' }} />
    </Tabs>
  );
}
