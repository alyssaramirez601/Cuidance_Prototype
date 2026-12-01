import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { useNotificationsMenu } from '@/components/NotificationsMenu';
import { Text } from '@/components/Text';
import { layout, sizes, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';

type TabTitleBarProps = {
  title: string;
};

// Dec 1 navigation pass: Saved, Partners and Profile each had their own top bar (a search bar, hearts
// that only opened Saved, a small centered title). They now share this one: the page title, then
// Search and the notifications bell, in the same place on every tab. Home and Explore keep the logo
export function TabTitleBar({ title }: TabTitleBarProps) {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const { open: openNotifications } = useNotificationsMenu();
  return (
    <View style={styles.row}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Pressable onPress={() => router.push('/search')} accessibilityRole="button" accessibilityLabel="Search" style={styles.icon}>
        <Icon name="search" size={sizes.icon.large} color={c.brand} />
      </Pressable>
      <Pressable onPress={openNotifications} accessibilityRole="button" accessibilityLabel="Notifications" style={styles.icon}>
        <Icon name="bell" size={sizes.icon.large} color={c.brand} />
      </Pressable>
    </View>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    title: {
      flex: 1,
      ...type.display,
      color: c.brand,
    },
    icon: {
      width: layout.minTouchTarget,
      height: layout.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }),
);
