import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { useNotificationsMenu } from '@/components/NotificationsMenu';
import { Icon } from '@/components/Icon';
import { layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';

type SearchBarProps = {
  // Explore's design uses a deeper field color in dark mode
  fill?: string;
  showIcons?: boolean;
};

// Sephora's top bar (Dec 1 blend): a search pill with Scan inside it, then Saved and Notifications.
// The pill opens the Search page, where the typing happens
export function SearchBar({ fill, showIcons = true }: SearchBarProps) {
  const styles = useStyles();
  const c = useColors();
  const { open: openNotifications } = useNotificationsMenu();
  const router = useRouter();
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.push('/search')}
        accessibilityRole="search"
        accessibilityLabel="Search products, ingredients and topics"
        style={[styles.pill, fill ? { backgroundColor: fill } : null]}
      >
        <Icon name="search" size={sizes.icon.medium} color={c.inkMuted} />
        <Text style={styles.placeholder} numberOfLines={1}>
          Search products, ingredients, topics
        </Text>
        <Pressable onPress={() => router.push('/explore/scan')} accessibilityRole="button" accessibilityLabel="Scan a product" hitSlop={space[12]}>
          <Icon name="scan" size={sizes.icon.medium} color={c.brand} />
        </Pressable>
      </Pressable>
      {showIcons ? (
        <>
          <Pressable onPress={() => router.navigate('/saved')} accessibilityRole="button" accessibilityLabel="Saved" style={styles.icon}>
            <Icon name="heart" size={sizes.icon.large} color={c.brand} />
          </Pressable>
          <Pressable onPress={openNotifications} accessibilityRole="button" accessibilityLabel="Notifications" style={styles.icon}>
            <Icon name="bell" size={sizes.icon.large} color={c.brand} />
          </Pressable>
        </>
      ) : null}
    </View>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[4],
  },
  pill: {
    flex: 1,
    minHeight: layout.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[8],
    paddingHorizontal: space[12],
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: c.brand,
    backgroundColor: c.surface,
    boxShadow: g.shadowLift,
  },
  placeholder: {
    flex: 1,
    ...type.body,
    fontSize: 14,
    color: c.inkMuted,
  },
  icon: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
