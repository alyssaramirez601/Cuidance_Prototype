import { usePathname, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TabBar, type TabId } from '@/components/TabBar';
import { useTheme } from '@/hooks/useTheme';

// Which tab a page outside the tab group belongs to (Alyssa, Dec 1: the bar should always be there).
// Quiz questions, Getting started and the signed-out screens are left out: they're one-view flows
// with their own way out ("Save and exit")
export function tabFor(path: string): TabId | null {
  if (path.startsWith('/explore/') || path === '/search') return 'explore';
  if (path.startsWith('/saved/')) return 'saved';
  if (path.startsWith('/shop/')) return 'shop';
  if (path.startsWith('/profile/')) return 'profile';
  if (path === '/quiz/result') return 'home';
  return null;
}

// The same floating bar the tabs use, shown under pages that open on top of the tabs
export function StackTabBar() {
  const path = usePathname();
  const router = useRouter();
  const { c } = useTheme();
  const active = tabFor(path);
  if (!active) return null;
  return (
    <SafeAreaView edges={['bottom']} style={{ backgroundColor: c.background }}>
      <TabBar active={active} onSelect={(tab) => router.navigate(`/${tab}`)} />
    </SafeAreaView>
  );
}
