import { useRouter } from 'expo-router';

import { AppHeader } from '@/components/AppHeader';
import { ScreenShell } from '@/components/ScreenShell';
import { TodayInfoGrid } from '@/components/TodayInfoGrid';

export default function TodayScreen() {
  const router = useRouter();

  return (
    <ScreenShell>
      <AppHeader onCalendarPress={() => router.push('/calendar')} />
      <TodayInfoGrid />
    </ScreenShell>
  );
}
