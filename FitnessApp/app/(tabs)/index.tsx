import { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';

import { ActivityBarChart } from '@/components/ActivityBarChart';
import { ActivityCards } from '@/components/ActivityCards';
import { AppHeader } from '@/components/AppHeader';
import { MyPlanCard } from '@/components/MyPlanCard';
import { ScreenShell } from '@/components/ScreenShell';
import { DayStats, StatsOverview } from '@/components/StatsOverview';
import { chartBars } from '@/constants/assets';
import { scale } from '@/constants/layout';

export default function HomeScreen() {
  const router = useRouter();
  const [bars, setBars] = useState(chartBars);

  return (
    <ScreenShell>
      <AppHeader onCalendarPress={() => router.push('/calendar')} />
      <StatsOverview
        onPressTotal={() => router.push('/calories-details')}
        onDayChange={(stats: DayStats) => setBars(stats.bars)}
      />
      <View style={{ marginTop: scale(4) }}>
        <ActivityBarChart bars={bars} />
      </View>
      <ActivityCards
        onSelectCard={(label) =>
          router.push(label === 'Dumbbell' ? '/calories-details' : '/activity-details')
        }
      />
      <MyPlanCard onPress={() => router.navigate('/(tabs)/plans')} />
    </ScreenShell>
  );
}
