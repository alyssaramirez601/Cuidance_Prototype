import { Image, type ImageSource } from 'expo-image';
import type { Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { NavHeader } from '@/components/NavHeader';
import { space, type } from '@/constants/tokens';
import { makeStyles } from '@/hooks/useTheme';

type PageHeaderProps = {
  title: string;
  intro?: string;
  // Leave out on pages without a picture
  art?: ImageSource | number;
  // Where Back goes when there's no history, like after opening a link straight to the page
  backTo?: Href;
};

// Back says where it goes (Dec 1 blend, Ulta's top bar)
const BACK_LABELS: Record<string, string> = {
  '/profile': 'Profile',
  '/explore': 'Explore',
  '/saved': 'Saved',
  '/shop': 'Partners',
  '/home': 'Home',
  '/explore/education': 'Education',
  '/explore/scan': 'Scan',
  '/explore/ingredients': 'Ingredients',
};

// Top of each inner page: the shared top bar, an illustration if there is one, then the title and intro.
// The art is decoration, so screen readers skip it and read the title instead
export function PageHeader({ title, intro, art, backTo = '/profile' }: PageHeaderProps) {
  const styles = useStyles();
  return (
    <View style={styles.header}>
      {/* Opened from a link or a refresh there's nothing to go back to, so it returns to backTo */}
      <NavHeader backLabel={typeof backTo === 'string' ? BACK_LABELS[backTo] ?? 'Back' : 'Back'} backTo={backTo} />
      {art ? <Image source={art} style={styles.art} contentFit="contain" accessible={false} accessibilityLabel="" /> : null}
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {intro ? <Text style={styles.intro}>{intro}</Text> : null}
    </View>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  header: {
    gap: space[8],
  },
  art: {
    width: space[48] * 2,
    height: space[48] * 2,
    marginBottom: space[8],
  },
  title: {
    ...type.heading,
    color: c.brand,
    marginTop: space[8],
  },
  intro: {
    ...type.body,
    color: c.inkMuted,
  },
}));
