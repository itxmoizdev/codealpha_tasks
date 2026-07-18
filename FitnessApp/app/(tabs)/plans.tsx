import { useRouter } from 'expo-router';

import { AppHeader } from '@/components/AppHeader';
import { MyPlanCard } from '@/components/MyPlanCard';
import { RecentPlanSection } from '@/components/RecentPlanSection';
import { ScreenShell } from '@/components/ScreenShell';

export default function PlansScreen() {
  const router = useRouter();

  return (
    <ScreenShell>
      <AppHeader onCalendarPress={() => router.push('/calendar')} />
      <MyPlanCard accent="pink" onPress={() => router.navigate('/(tabs)/today')} />
      <RecentPlanSection />
    </ScreenShell>
  );
}
