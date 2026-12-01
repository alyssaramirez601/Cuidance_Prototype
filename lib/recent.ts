import AsyncStorage from '@react-native-async-storage/async-storage';

// Recent searches and recently viewed products for the Search page (Dec 1 blend). Kept on this phone
// only, never sent anywhere, like the appearance setting
const SEARCHES = 'cuidance.recentSearches';
const VIEWED = 'cuidance.recentlyViewed';
const MAX = 6;

async function read(key: string): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(key);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

async function push(key: string, value: string): Promise<void> {
  const clean = value.trim();
  if (!clean) return;
  const list = (await read(key)).filter((x) => x.toLowerCase() !== clean.toLowerCase());
  try {
    await AsyncStorage.setItem(key, JSON.stringify([clean, ...list].slice(0, MAX)));
  } catch {
    // Storage can be unavailable (private browsing); recents are a convenience, so skip quietly
  }
}

export const recentSearches = {
  list: () => read(SEARCHES),
  add: (q: string) => push(SEARCHES, q),
  remove: async (q: string) => {
    const list = (await read(SEARCHES)).filter((x) => x !== q);
    await AsyncStorage.setItem(SEARCHES, JSON.stringify(list)).catch(() => undefined);
  },
  clear: () => AsyncStorage.removeItem(SEARCHES).catch(() => undefined),
};

export const recentlyViewed = {
  list: () => read(VIEWED),
  add: (productId: string) => push(VIEWED, productId),
  clear: () => AsyncStorage.removeItem(VIEWED).catch(() => undefined),
};
