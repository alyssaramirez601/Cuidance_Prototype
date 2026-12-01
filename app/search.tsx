import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, TextInput as RNTextInput, StyleSheet, View } from 'react-native';
import { BODY_MAX_SCALE, Text } from '@/components/Text';

import { Appear } from '@/components/Appear';
import { Icon } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { SearchResults } from '@/components/SearchResults';
import { layout, letterSpacing, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { searchCopy } from '@/data/exploreCopy';
import { findProduct, productImage } from '@/lib/explore';
import { recentlyViewed, recentSearches } from '@/lib/recent';

const ARCH_TINTS = ['clay', 'olive', 'waveBlue', 'green'] as const;

// Search page, Dec 1 blend (Sephora's and Ulta's search screens): Scan, recently viewed, recent searches
// and trending topics, each marked with a small cut-paper arch in the collage colors. Typing shows results
export default function SearchScreen() {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
  const [viewed, setViewed] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      recentSearches.list().then(setRecent);
      recentlyViewed.list().then(setViewed);
    }, []),
  );

  const remember = () => recentSearches.add(query).then(() => recentSearches.list().then(setRecent));
  const viewedProducts = viewed.map((id) => findProduct(id)).filter((p) => p !== undefined);
  const searching = query.trim().length > 0;

  return (
    <Screen>
      <View style={styles.top}>
        <View style={styles.field}>
          <Icon name="search" size={sizes.icon.medium} color={c.inkMuted} />
          <RNTextInput
          maxFontSizeMultiplier={BODY_MAX_SCALE}
            autoFocus
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={remember}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel={searchCopy.label}
            placeholder={searchCopy.placeholder}
            placeholderTextColor={c.inkMuted}
            style={styles.input}
          />
        </View>
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.navigate('/home'))} accessibilityRole="button" style={styles.cancel}>
          <Text style={styles.link}>{searchCopy.cancel}</Text>
        </Pressable>
      </View>

      {searching ? (
        <SearchResults query={query} onOpen={remember} />
      ) : (
        <>
          <Appear>
            <Pressable onPress={() => router.push('/explore/scan')} accessibilityRole="button" accessibilityLabel={searchCopy.scanTitle} style={[styles.scan, { boxShadow: g.shadowLift }]}>
              <View style={styles.scanIcon}>
                <Icon name="scan" size={sizes.icon.large} color={c.onBrand} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.scanTitle}>{searchCopy.scanTitle}</Text>
                <Text style={styles.caption}>{searchCopy.scanBody}</Text>
              </View>
            </Pressable>
          </Appear>

          {viewedProducts.length ? (
            <View style={styles.section}>
              <Head title={searchCopy.viewedTitle} onClear={() => recentlyViewed.clear().then(() => setViewed([]))} />
              <View style={styles.viewed}>
                {viewedProducts.map((p) => {
                  const img = productImage(p);
                  return (
                    <Pressable key={p.id} onPress={() => router.push(`/explore/product/${p.id}`)} accessibilityRole="button" accessibilityLabel={`${p.brand} ${p.name}`} style={[styles.thumb, { boxShadow: g.shadowLift }]}>
                      <Image source={img.source} style={img.kind === 'scene' ? StyleSheet.absoluteFill : styles.thumbArt} contentFit={img.kind === 'scene' ? 'cover' : 'contain'} accessible={false} accessibilityLabel="" />
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}

          {recent.length ? (
            <View style={styles.section}>
              <Head title={searchCopy.recentTitle} onClear={() => recentSearches.clear().then(() => setRecent([]))} />
              <View>
                {recent.map((q) => (
                  <View key={q} style={styles.row}>
                    <Pressable onPress={() => setQuery(q)} accessibilityRole="button" accessibilityLabel={q} style={styles.rowMain}>
                      <Icon name="clock" size={sizes.icon.medium} color={c.inkMuted} />
                      <Text style={styles.body}>{q}</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => recentSearches.remove(q).then(() => recentSearches.list().then(setRecent))}
                      accessibilityRole="button"
                      accessibilityLabel={searchCopy.remove(q)}
                      style={styles.remove}
                    >
                      <Icon name="close" size={sizes.icon.small} color={c.inkMuted} />
                    </Pressable>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={styles.eyebrow} accessibilityRole="header">
              {searchCopy.trendingTitle}
            </Text>
            <View>
              {searchCopy.trending.map((t, i) => (
                <Pressable key={t.term} onPress={() => setQuery(t.term)} accessibilityRole="button" accessibilityLabel={`${t.term}, ${t.area}`} style={styles.row}>
                  <View style={styles.rowMain}>
                    <View style={[styles.arch, { backgroundColor: g[ARCH_TINTS[i % ARCH_TINTS.length]], boxShadow: g.shadowShape }]} />
                    <Text style={styles.body}>{t.term}</Text>
                  </View>
                  <Text style={styles.caption}>{t.area}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </>
      )}
    </Screen>
  );
}

function Head({ title, onClear }: { title: string; onClear: () => void }) {
  const styles = useStyles();
  return (
    <View style={styles.head}>
      <Text style={styles.eyebrow} accessibilityRole="header">
        {title}
      </Text>
      <Pressable onPress={onClear} accessibilityRole="button" accessibilityLabel={`${searchCopy.clearAll}: ${title}`} style={styles.clear}>
        <Text style={styles.link}>{searchCopy.clearAll}</Text>
      </Pressable>
    </View>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    marginTop: -space[8],
  },
  field: {
    flex: 1,
    minHeight: layout.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[8],
    paddingHorizontal: space[12],
    borderRadius: radius.pill,
    borderWidth: stroke.strong,
    borderColor: c.accent,
    backgroundColor: c.surface,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: layout.minTouchTarget,
    ...type.body,
    color: c.ink,
    outlineStyle: 'none',
  } as object,
  cancel: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  scan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surfaceWarm,
  },
  scanIcon: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: radius.small,
    borderBottomRightRadius: radius.small,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.brand,
  },
  scanTitle: {
    ...type.label,
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.ink,
  },
  flex: {
    flex: 1,
    gap: space[4],
  },
  section: {
    gap: space[8],
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.inkMuted,
  },
  clear: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  viewed: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[12],
  },
  thumb: {
    width: space[48] + space[12],
    height: space[48] + space[12],
    borderRadius: radius.medium,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: g.waveBlue,
  },
  thumbArt: {
    width: '75%',
    height: '85%',
  },
  row: {
    minHeight: layout.minTouchTarget + space[4],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: stroke.default,
    borderBottomColor: c.border,
  },
  rowMain: {
    flex: 1,
    minHeight: layout.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
  },
  remove: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -space[12],
  },
  // A small cut-paper arch in the Sunlit Collage colors marks each trending topic
  arch: {
    width: space[16],
    height: space[24],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: space[4],
    borderBottomRightRadius: space[4],
  },
  link: {
    ...type.label,
    color: c.accent,
  },
  body: {
    ...type.body,
    color: c.ink,
  },
  caption: {
    ...type.caption,
    color: c.inkMuted,
  },
}));
