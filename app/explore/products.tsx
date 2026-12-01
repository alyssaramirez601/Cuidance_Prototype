import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { LoadingState } from '@/components/LoadingState';
import { NavHeader } from '@/components/NavHeader';
import { ProductTile } from '@/components/ProductTile';
import { Screen } from '@/components/Screen';
import { Tabs } from '@/components/Tabs';
import { fontFamily, layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { departments, findCategory, findDepartment } from '@/data/categories';
import { productsCopy } from '@/data/exploreCopy';
import { useAuth } from '@/hooks/useAuth';
import { usePrivacyChoices } from '@/hooks/usePrivacyChoices';
import { useProfileData } from '@/hooks/useProfileData';
import { productsFor } from '@/lib/explore';
import { pickedAreas } from '@/lib/quizFlow';
import { isFragranceFree, mayFit, sortProducts, type SortKey } from '@/lib/fit';

type Params = { department?: string; category?: string; sub?: string; forYou?: string; ff?: string; sort?: string };

// Prototype screen 09, with Ulta- and Sephora-style departments, categories and subcategories.
// The choice lives in the link (params), so Back and refresh keep the same filter
export default function ProductsScreen() {
  const { session } = useAuth();
  if (!session) return <LoadingState label={productsCopy.title} />;
  return <ProductsContent userId={session.user.id} />;
}

function ProductsContent({ userId }: { userId: string }) {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<Params>();
  const { state } = useProfileData(userId);
  const forYou = params.forYou === '1';
  const department = findDepartment(params.department);
  const category = findCategory(params.department, params.category);

  const { personalize } = usePrivacyChoices(userId);
  // Personalization off: no May fit badges, and Best fit falls back to the curated order
  const answers = state.status === 'ready' && personalize ? state.data.answers : {};
  const areas = pickedAreas(answers);
  const list = forYou
    ? productsFor({ areas })
    : productsFor({ department: department?.id, category: category?.id, sub: params.sub || undefined });

  const fragranceOnly = params.ff === '1';
  const sort: SortKey = params.sort === 'fit' || params.sort === 'all' ? params.sort : 'relevant';
  const [sortOpen, setSortOpen] = useState(false);
  const shown = sortProducts(fragranceOnly ? list.filter(isFragranceFree) : list, sort, answers);
  const set = (next: Params) =>
    router.setParams({ department: undefined, category: undefined, sub: undefined, forYou: undefined, ff: params.ff, sort: params.sort, ...next });
  const title = category?.label ?? department?.label ?? productsCopy.title;
  // Names like "Makeup and nails" got cut to "Makeup …" beside the title, so long ones just say Back
  const parent = category && department ? department.label : 'Explore';
  const backLabel = parent.length > 10 ? 'Back' : parent;

  return (
    <Screen>
      <NavHeader
        backLabel={backLabel}
        backTo="/explore"
        title={title}
        actions={[{ icon: 'search', label: 'Search', onPress: () => router.push('/search') }]}
      />

      <View style={styles.wrap}>
        <Chip
          label={productsCopy.myAreas}
          state={forYou ? 'selected' : 'default'}
          onPress={() => (forYou ? set({}) : set({ forYou: '1' }))}
        />
        <Chip
          label={productsCopy.fragranceFree}
          state={fragranceOnly ? 'selected' : 'default'}
          onPress={() => router.setParams({ ff: fragranceOnly ? undefined : '1' })}
        />
      </View>

      {/* The department tabs only show when browsing everything; inside a department, the header says where you are */}
      {!department ? (
      <View style={styles.bleed}>
          <Tabs
            scrollable
            tabs={[
              { key: 'foryou', label: productsCopy.forYou },
              { key: 'all', label: productsCopy.all },
              ...departments.map((d) => ({ key: d.id, label: d.short })),
            ]}
            activeKey={forYou ? 'foryou' : 'all'}
            onChange={(key) => (key === 'foryou' ? set({ forYou: '1' }) : key === 'all' ? set({}) : set({ department: key }))}
          />
        </View>
      ) : null}

      {/* One sideways row each, so the filters never take over the page (Alyssa, Dec 1) */}
      {department && !forYou ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.chipRow}>
          <Chip label={productsCopy.all} state={!category ? 'selected' : 'default'} onPress={() => set({ department: department.id })} />
          {department.categories.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.label}
              state={category?.id === cat.id ? 'selected' : 'default'}
              onPress={() => set({ department: department.id, category: cat.id })}
            />
          ))}
        </ScrollView>
      ) : null}

      {category && category.subs.length && !forYou ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.chipRow}>
          {category.subs.map((sub) => (
            <Chip
              key={sub.id}
              label={sub.label}
              state={params.sub === sub.id ? 'selected' : 'default'}
              onPress={() =>
                set({ department: department?.id, category: category.id, sub: params.sub === sub.id ? undefined : sub.id })
              }
            />
          ))}
        </ScrollView>
      ) : null}

      {forYou ? <Text style={styles.note}>{areas.length ? productsCopy.forYouNote : productsCopy.forYouEmpty}</Text> : null}

      {state.status === 'loading' && forYou ? (
        <LoadingState label={productsCopy.title} />
      ) : list.length === 0 ? (
        forYou && !areas.length ? null : <Text style={styles.empty}>{productsCopy.categoryEmpty}</Text>
      ) : (
        <>
          {/* The sort menu floats over the products instead of pushing them down (Alyssa, Dec 1) */}
          <View style={styles.countRow}>
            <Text style={styles.count}>{productsCopy.count(shown.length)}</Text>
            <Pressable
              onPress={() => setSortOpen((open) => !open)}
              accessibilityRole="button"
              accessibilityState={{ expanded: sortOpen }}
              accessibilityLabel={`${productsCopy.sortLabel} ${productsCopy.sorts[sort]}`}
              style={styles.sort}
            >
              <Text style={styles.sortText}>
                {productsCopy.sortLabel} <Text style={styles.sortValue}>{productsCopy.sorts[sort]}</Text>
              </Text>
              <View style={sortOpen ? styles.chevronUp : styles.chevronDown}>
                <Icon name="chevron" size={sizes.icon.small} color={c.ink} />
              </View>
            </Pressable>
            {sortOpen ? (
              // A small dropdown under the sort button: Relevant, Best fit, All
              <View style={[styles.menu, { boxShadow: g.shadowLift }]} accessibilityRole="menu" accessibilityLabel={productsCopy.sortMenu}>
                {(['relevant', 'fit', 'all'] as const).map((key) => (
                  <Pressable
                    key={key}
                    onPress={() => {
                      router.setParams({ sort: key === 'relevant' ? undefined : key });
                      setSortOpen(false);
                    }}
                    accessibilityRole="menuitem"
                    accessibilityState={{ selected: sort === key }}
                    accessibilityLabel={productsCopy.sorts[key]}
                    style={styles.menuItem}
                  >
                    <Text style={[styles.menuText, sort === key && styles.menuTextOn]}>{productsCopy.sorts[key]}</Text>
                    {sort === key ? <Icon name="check" size={sizes.icon.medium} color={c.selected} /> : null}
                  </Pressable>
                ))}
              </View>
            ) : null}
          </View>
          <View style={styles.grid}>
            {shown.map((product) => (
              <View key={product.id} style={styles.cell}>
                <ProductTile
                  product={product}
                  fits={mayFit(product, answers)}
                  info={product.hasShades ? productsCopy.shades : product.size}
                  onPress={() => router.push(`/explore/product/${product.id}`)}
                />
              </View>
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  // A sideways scroll row inside the page's scroll grows to fill the screen unless told not to
  bleed: {
    marginHorizontal: -layout.screenEdge,
    flexGrow: 0,
    flexShrink: 0,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[8],
  },
  note: {
    ...type.caption,
    color: c.inkMuted,
  },
  empty: {
    ...type.body,
    color: c.inkMuted,
  },
  countRow: {
    zIndex: 10,
    elevation: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: {
    ...type.title,
    fontFamily: fontFamily.display,
    color: c.brand,
  },
  chipRow: {
    gap: space[8],
    paddingHorizontal: layout.screenEdge,
  },
  sort: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[4],
    minHeight: layout.minTouchTarget,
  },
  chevronDown: {
    transform: [{ rotate: '90deg' }],
  },
  chevronUp: {
    transform: [{ rotate: '-90deg' }],
  },
  menu: {
    position: 'absolute',
    top: '100%',
    right: 0,
    zIndex: 10,
    elevation: 10,
    minWidth: space[48] * 4,
    paddingVertical: space[4],
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[12],
    minHeight: layout.minTouchTarget,
    paddingHorizontal: layout.insideComponent,
  },
  menuText: {
    ...type.body,
    color: c.ink,
  },
  menuTextOn: {
    fontWeight: '700',
    color: c.selected,
  },
  sortText: {
    ...type.body,
    color: c.ink,
  },
  sortValue: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  // Two columns, like Ulta's and Sephora's product grids
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -space[8],
    rowGap: space[16],
  },
  cell: {
    width: '50%',
    paddingHorizontal: space[8],
  },
  art: {
    width: space[32] + space[8],
    height: space[48],
  },
}));
