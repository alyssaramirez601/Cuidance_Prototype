import { useRouter, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Icon, type IconName } from '@/components/Icon';
import { layout, sizes, space, stroke, type } from '@/constants/tokens';
import { usePreviousPage } from '@/hooks/usePreviousPage';
import { makeStyles, useColors } from '@/hooks/useTheme';

type Action = { icon: IconName; label: string; onPress: () => void };

type NavHeaderProps = {
  // What Back says and where it goes when there's no history (a link opened straight to the page).
  // With history, Back returns to the page before and says its name
  backLabel?: string;
  backTo?: Href;
  title?: string;
  actions?: Action[];
};

// The Ulta-style top bar for pages under a tab (Dec 1 blend): Back with the page you came from,
// a centered title, and up to two icon buttons
export function NavHeader({ backLabel: fallbackLabel = 'Back', backTo, title, actions = [] }: NavHeaderProps) {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const previous = usePreviousPage();
  const backLabel = previous?.label ?? fallbackLabel;
  const spoken = previous?.fullLabel ?? fallbackLabel;
  const goBack = () => (router.canGoBack() ? router.back() : backTo ? router.navigate(backTo) : router.navigate('/home'));
  return (
    <View style={styles.bar}>
      <Pressable onPress={goBack} accessibilityRole="button" accessibilityLabel={spoken === 'Back' ? 'Back' : `Back to ${spoken}`} style={styles.back}>
        <Icon name="back" size={sizes.icon.large} color={c.brand} />
        <Text style={styles.backText} numberOfLines={1}>
          {backLabel}
        </Text>
      </Pressable>
      {title ? (
        <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View style={styles.spacer} />
      )}
      <View style={styles.actions}>
        {actions.map((a) => (
          <Pressable key={a.label} onPress={a.onPress} accessibilityRole="button" accessibilityLabel={a.label} style={styles.icon}>
            <Icon name={a.icon} size={sizes.icon.large} color={c.brand} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: -layout.screenEdge,
    marginTop: -space[16],
    paddingHorizontal: space[8],
    paddingBottom: space[4],
    borderBottomWidth: stroke.default,
    borderBottomColor: c.border,
  },
  back: {
    flex: 1,
    minHeight: layout.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  backText: {
    ...type.body,
    color: c.brand,
    flexShrink: 1,
  },
  title: {
    flex: 2,
    ...type.label,
    fontSize: 16,
    textAlign: 'center',
    color: c.ink,
  },
  spacer: {
    flex: 2,
  },
  actions: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  icon: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
