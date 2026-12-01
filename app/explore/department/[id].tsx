import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Appear } from '@/components/Appear';
import { Button } from '@/components/Button';
import { ListRow } from '@/components/ListRow';
import { NavHeader } from '@/components/NavHeader';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { colors, fontFamily, radius, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { findDepartment } from '@/data/categories';
import { articles } from '@/data/education';
import { departmentCopy, exploreArt } from '@/data/exploreCopy';
import { countFor } from '@/lib/explore';

// "How to read a product label" fits every department, so it's always offered
const LABEL_GUIDE = 'read-a-label';

// Painted category tiles from Alyssa's Nov 25 Explore design, reused as each department's header
const painted: Record<'light' | 'dark', Record<string, number>> = {
  light: {
    makeup: require('@/assets/explore/tile-makeup-light.png'),
    skin: require('@/assets/explore/tile-skin-light.png'),
    hair: require('@/assets/explore/tile-hair-light.png'),
    fragrance: require('@/assets/explore/tile-fragrance-light.png'),
  },
  dark: {
    makeup: require('@/assets/explore/tile-makeup-dark.png'),
    skin: require('@/assets/explore/tile-skin-dark.png'),
    hair: require('@/assets/explore/tile-hair-dark.png'),
    fragrance: require('@/assets/explore/tile-fragrance-dark.png'),
  },
};
const TILE_RATIO = 411 / 229;

// A department's page, Dec 1 blend: Ulta's drill-down list. The categories come straight from the
// shared category tree (data/categories.ts, the same as the Admin Web's product-categories.ts), so
// the app and the admin always match. "Explore by" links to guides for the department's care area
export default function DepartmentScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { scheme } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const department = findDepartment(id);

  if (!department) {
    return (
      <Screen>
        <PageHeader title={departmentCopy.notFoundTitle} intro={departmentCopy.notFoundBody} backTo="/explore" />
        <Button label={departmentCopy.backToExplore} onPress={() => router.navigate('/explore')} />
      </Screen>
    );
  }

  const open = (params: Record<string, string>) =>
    router.push({ pathname: '/explore/products', params: { department: department.id, ...params } });
  const art = painted[scheme][department.id];
  const guides = articles.filter((a) => a.area === department.area).slice(0, 3);
  const total = countFor({ department: department.id });

  return (
    <Screen>
      <NavHeader
        backLabel="Explore"
        backTo="/explore"
        title={department.label}
        actions={[{ icon: 'search', label: 'Search', onPress: () => router.push('/search') }]}
      />

      <Appear>
        <Pressable onPress={() => open({})} accessibilityRole="button" accessibilityLabel={departmentCopy.shopAll(department.label)} style={styles.hero}>
          {art ? (
            <Image source={art} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
          ) : (
            <View style={styles.paper}>
              <Image source={exploreArt[department.id]} style={styles.paperArt} contentFit="contain" contentPosition="right bottom" accessible={false} />
            </View>
          )}
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>{department.label}</Text>
            <Text style={styles.heroCount}>{departmentCopy.heroCount(total)}</Text>
          </View>
        </Pressable>
      </Appear>

      <Appear order={1}>
        <ListRow label={departmentCopy.shopAll(department.label)} onPress={() => open({})} />
        {department.categories.map((cat) => {
          // Empty categories stay listed so the tree matches the admin, but without a "0 products" line
          const n = countFor({ department: department.id, category: cat.id });
          return <ListRow key={cat.id} label={cat.label} detail={n ? departmentCopy.count(n) : undefined} onPress={() => open({ category: cat.id })} />;
        })}
      </Appear>

      <Appear order={2} style={styles.section}>
        <Text style={styles.heading} accessibilityRole="header">
          {departmentCopy.exploreBy}
        </Text>
        <View>
          {guides.map((a) => (
            <ListRow key={a.id} label={a.title} onPress={() => router.push(`/explore/article/${a.id}`)} />
          ))}
          {guides.some((a) => a.id === LABEL_GUIDE) ? null : (
            <ListRow label={articles.find((a) => a.id === LABEL_GUIDE)?.title ?? ''} onPress={() => router.push(`/explore/article/${LABEL_GUIDE}`)} />
          )}
          <ListRow label={departmentCopy.ingredientLookup} onPress={() => router.push('/explore/ingredients')} />
        </View>
      </Appear>
    </Screen>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  hero: {
    marginHorizontal: -space[8],
    aspectRatio: TILE_RATIO,
  },
  paper: {
    position: 'absolute',
    top: space[8],
    right: space[8],
    bottom: space[8],
    left: space[8],
    borderRadius: radius.medium,
    backgroundColor: g.paper,
    overflow: 'hidden',
    boxShadow: g.shadowLift,
  },
  paperArt: {
    position: 'absolute',
    right: space[8],
    bottom: space[8],
    width: '44%',
    height: '74%',
  },
  heroText: {
    position: 'absolute',
    left: '8%',
    top: '13%',
    width: '52%',
    gap: space[4],
  },
  // The painted tiles stay cream in both modes, so their words use Guidance Ink in both
  heroTitle: {
    fontFamily: fontFamily.display,
    fontSize: type.heading.fontSize,
    lineHeight: type.heading.lineHeight,
    color: colors.light.ink,
  },
  heroCount: {
    ...type.caption,
    color: colors.light.ink,
  },
  section: {
    gap: space[8],
  },
  heading: {
    ...type.heading,
    color: c.brand,
  },
}));
