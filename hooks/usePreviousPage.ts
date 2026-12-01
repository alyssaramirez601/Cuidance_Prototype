import { useNavigation, useRouter } from 'expo-router';
import { useCallback } from 'react';

import { departments } from '@/data/categories';

// Dec 1 (Alyssa): Back always returns to the page you came from, and says its name. Opening Your
// results from Profile and tapping Back lands on Profile, not Home.

type Route = { name: string; params?: Record<string, unknown>; state?: { index?: number; routes: Route[] } };

const TAB_LABELS: Record<string, string> = { home: 'Home', explore: 'Explore', saved: 'Saved', shop: 'Partners', profile: 'Profile' };

const PAGE_LABELS: Record<string, string> = {
  search: 'Search',
  start: 'Home',
  'saved/[id]': 'Result',
  'saved/board/[id]': 'Board',
  'shop/product/[id]': 'Partners',
  'shop/collection/[id]': 'Partners',
  'profile/attributes': 'Attributes',
  'profile/history': 'History',
  'profile/products': 'Products',
  'profile/privacy': 'Privacy',
  'profile/notifications': 'Notifications',
  'profile/account': 'Account',
  'profile/appearance': 'Appearance',
  'profile/help': 'Help',
  'explore/products': 'Products',
  'explore/product/[id]': 'Product',
  'explore/ingredients': 'Ingredients',
  'explore/ingredient/[name]': 'Ingredient',
  'explore/education': 'Education',
  'explore/article/[id]': 'Article',
  'explore/scan': 'Scan',
  'explore/barcode/[code]': 'Scan',
  'explore/add-product': 'Add product',
  'quiz/result': 'Result',
};

// The quiz is one trip: leaving it (Back from the result, Save and exit) skips its question pages
const isQuizStep = (name: string) => name.startsWith('quiz/') || name === 'preview';

// Longer names were cut off beside the page title ("Makeup …"), so they just say Back
const MAX_LABEL = 10;

function labelFor(route: Route): string {
  if (route.name === '(tabs)') {
    const inner = route.state?.routes[route.state.index ?? 0];
    return (inner && TAB_LABELS[inner.name]) || 'Back';
  }
  if (route.name === 'explore/department/[id]') {
    return departments.find((d) => d.id === route.params?.id)?.label ?? 'Back';
  }
  return PAGE_LABELS[route.name] ?? 'Back';
}

function stackRoutes(navigation: { getState: () => unknown }): { routes: Route[]; index: number } | null {
  const state = navigation.getState() as { routes: Route[]; index?: number } | undefined;
  if (!state?.routes?.length) return null;
  return { routes: state.routes, index: state.index ?? state.routes.length - 1 };
}

// The page under this one, skipping quiz steps when `skipQuiz` is set. null when there's no history,
// like after opening a link straight to the page
export function usePreviousPage(skipQuiz = false): { label: string; fullLabel: string; depth: number } | null {
  const navigation = useNavigation<{ getState: () => unknown }>();
  const stack = stackRoutes(navigation);
  if (!stack) return null;
  let i = stack.index - 1;
  while (skipQuiz && i >= 0 && isQuizStep(stack.routes[i].name)) i -= 1;
  if (i < 0) return null;
  const label = labelFor(stack.routes[i]);
  // fullLabel is for screen readers, which aren't short on space
  return { label: label.length > MAX_LABEL ? 'Back' : label, fullLabel: label, depth: stack.index - i };
}

// Leaves the quiz (or a result reached through it) for the page it was started from, or Home
export function useLeaveQuiz() {
  const router = useRouter();
  const navigation = useNavigation<{ getState: () => unknown }>();
  return useCallback(() => {
    const stack = stackRoutes(navigation);
    if (stack) {
      let i = stack.index - 1;
      while (i >= 0 && isQuizStep(stack.routes[i].name)) i -= 1;
      if (i >= 0) {
        router.dismiss(stack.index - i);
        return;
      }
    }
    router.replace('/home');
  }, [navigation, router]);
}
