import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { Text } from '@/components/Text';

import { Appear } from '@/components/Appear';
import { Button } from '@/components/Button';
import { EvidenceDots } from '@/components/EvidenceDots';
import { Icon, type IconName } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { NavHeader } from '@/components/NavHeader';
import { PageHeader } from '@/components/PageHeader';
import { ProductActions } from '@/components/ProductActions';
import { ShadePicker } from '@/components/ShadePicker';
import { productShades } from '@/data/shades';
import { articleIdForGuidance } from '@/data/education';
import { ProductTile } from '@/components/ProductTile';
import { Screen } from '@/components/Screen';
import { layout, letterSpacing, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { findCategory, findDepartment } from '@/data/categories';
import { productCopy } from '@/data/exploreCopy';
import { areaLabels } from '@/data/appCopy';
import { useAuth } from '@/hooks/useAuth';
import { usePrivacyChoices } from '@/hooks/usePrivacyChoices';
import { useProfileData } from '@/hooks/useProfileData';
import { findProduct, notedIngredients, productImage, productsFor, storeLinks } from '@/lib/explore';
import { fitReasons, isFragranceFree, libraryFor, mayFit } from '@/lib/fit';
import { recentlyViewed } from '@/lib/recent';

type SectionKey = 'Top' | 'Highlights' | 'Ingredients' | 'Fit' | 'Similar';

const HIGHLIGHT_ICONS: IconName[] = ['drop', 'sun', 'check', 'shield', 'flask', 'swatch'];

// Product page, Dec 1 blend: Ulta's "Product information" layout, Sephora's section tabs, Highlights
// and About, and Morphe's Details, ingredients and How to apply. Every fact comes from the Product
// Library (data/productLibrary.ts, mirrored from the Admin Web) or the label in data/products.ts.
// Nothing here is for sale: the bottom bar saves to a list
export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useAuth();
  const product = findProduct(id);
  const router = useRouter();

  if (!product) {
    return (
      <Screen>
        <PageHeader title={productCopy.notFoundTitle} intro={productCopy.notFoundBody} backTo="/explore" />
        <Button label={productCopy.searchInstead} onPress={() => router.navigate('/search')} />
      </Screen>
    );
  }
  return <ProductContent productId={product.id} userId={session?.user.id} />;
}

function ProductContent({ productId, userId }: { productId: string; userId?: string }) {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const product = findProduct(productId)!;
  const lib = libraryFor(product);
  const { state } = useProfileData(userId ?? '');
  const { personalize } = usePrivacyChoices(userId);
  // Personalization off: no May fit tag and no "Why it may fit you"
  const answers = state.status === 'ready' && personalize ? state.data.answers : {};
  const fits = mayFit(product, answers);
  const [showAll, setShowAll] = useState(false);
  // Remembered on this phone for the Search page's "Recently viewed"
  useEffect(() => {
    recentlyViewed.add(productId);
  }, [productId]);
  const [active, setActive] = useState<SectionKey>('Top');
  const scrollRef = useRef<ScrollViewInstance>(null);
  // Where each section starts, filled in as they lay out. A plain object kept for the screen's life
  const [offsets] = useState<Partial<Record<SectionKey, number>>>(() => ({}));

  const department = findDepartment(product.department);
  const category = findCategory(product.department, product.category);
  const sub = category?.subs.find((s) => s.id === product.sub);
  const noted = notedIngredients(product);
  const image = productImage(product);
  const fragranceFree = isFragranceFree(product);
  const similar = productsFor({ department: product.department }).filter((p) => p.id !== product.id).slice(0, 6);

  const mark = (key: SectionKey) => (e: { nativeEvent: { layout: { y: number } } }) => {
    offsets[key] = e.nativeEvent.layout.y;
  };
  const jump = (key: SectionKey) => {
    setActive(key);
    scrollRef.current?.scrollTo({ y: Math.max((offsets[key] ?? 0) - space[8], 0), animated: true });
  };

  // Highlights are the brand's claims (each with its source), plus fragrance-free when the label shows none
  const highlights = [
    ...(lib?.claims.map((cl) => cl.text) ?? []),
    ...(fragranceFree ? ['No fragrance on the ingredient list'] : []),
  ].slice(0, 6);

  return (
    <Screen
      scrollRef={scrollRef}
      footer={userId ? <ProductActions userId={userId} productId={product.id} layout="bar" /> : undefined}
    >
      <NavHeader
        backLabel="Back"
        backTo="/explore"
        title={productCopy.screenTitle}
        actions={[{ icon: 'search', label: 'Search', onPress: () => router.push('/search') }]}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsBleed} contentContainerStyle={styles.tabs} accessibilityRole="tablist">
        {productCopy.sections.map((key) => (
          <Pressable
            key={key}
            onPress={() => jump(key as SectionKey)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active === key }}
            style={[styles.tab, active === key && styles.tabActive]}
          >
            <Text style={[styles.tabText, active === key && styles.tabTextActive]}>{key}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Appear style={styles.titleBlock}>
        <Pressable
          onPress={() => lib && Linking.openURL(lib.url)}
          accessibilityRole="link"
          accessibilityLabel={productCopy.brandLink(product.brand)}
          hitSlop={{ top: space[12], bottom: space[12] }}
          style={styles.brandLink}
        >
          <Text style={styles.brand}>{product.brand}</Text>
        </Pressable>
        <Text style={styles.name} accessibilityRole="header">
          {product.name}
        </Text>
        {fits ? (
          <View style={styles.fitTag}>
            <Icon name="check" size={sizes.icon.small} color={c.onBrand} />
            <Text style={styles.fitTagText}>May fit you</Text>
          </View>
        ) : null}
      </Appear>

      <Appear order={1} style={[styles.hero, { boxShadow: g.shadowPaper }]}>
        <View style={styles.heroSun} />
        <View style={styles.heroArch} />
        <View style={styles.window}>
          {image.kind === 'scene' ? (
            <Image source={image.source} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} accessibilityLabel="" />
          ) : (
            <Image source={image.source} style={styles.heroArt} contentFit="contain" accessible={false} accessibilityLabel="" />
          )}
        </View>
      </Appear>

      <View style={styles.factGrid}>
        <Fact label={productCopy.typeLabel} value={product.type} />
        <Fact label={productCopy.sizeLabel} value={product.size} />
      </View>

      {product.hasShades && !lib?.shades ? (
        <View style={styles.shadeBox}>
          <Text style={styles.body}>{productCopy.shadeNote}</Text>
          <Text style={styles.caption}>{productCopy.shadePick}</Text>
        </View>
      ) : null}
      {productShades[product.id] ? <ShadePicker list={productShades[product.id]} /> : null}

      {userId ? <ProductActions userId={userId} productId={product.id} layout="own" /> : null}

      <View onLayout={mark('Fit')}>
        {fits ? (
          <View style={[styles.card, { boxShadow: g.shadowPaper }]}>
            <Text style={styles.cardTitle} accessibilityRole="header">
              {productCopy.fitTitle}
            </Text>
            <Text style={styles.caption}>{productCopy.fitIntro}</Text>
            {fitReasons(product, capitalize(areaLabels[product.area] ?? product.area), answers).map((reason) => (
              <View key={reason} style={styles.reason}>
                <View style={styles.reasonMark}>
                  <Icon name="check" size={sizes.icon.small} color={c.onBrand} />
                </View>
                <Text style={styles.body}>{reason}</Text>
              </View>
            ))}
            <Pressable onPress={() => router.push('/profile/attributes')} accessibilityRole="link" style={styles.inlineLink}>
              <Text style={styles.link}>{productCopy.fitEdit}</Text>
            </Pressable>
          </View>
        ) : null}
      </View>

      {highlights.length ? (
        <View style={styles.section} onLayout={mark('Highlights')}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {productCopy.highlightsTitle}
          </Text>
          <View style={styles.highlightGrid}>
            {highlights.map((text, i) => (
              <View key={text} style={styles.highlight}>
                <View style={[styles.badge, styles[`badge${i % 4}` as 'badge0'], { boxShadow: g.shadowLift }]}>
                  <Icon name={HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]} size={sizes.icon.large} color={c.ink} />
                </View>
                <Text style={styles.highlightText}>{text}</Text>
              </View>
            ))}
          </View>
          {lib ? <Text style={styles.caption}>{productCopy.highlightsSource}</Text> : null}
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          {productCopy.aboutTitle}
        </Text>
        {lib ? (
          <Text style={styles.about}>
            <Text style={styles.bold}>{productCopy.whatItIs} </Text>
            {lib.description}
          </Text>
        ) : null}
        <Text style={styles.about}>
          <Text style={styles.bold}>Category: </Text>
          {[department?.label, category?.label, sub?.label].filter(Boolean).join(' › ')}
        </Text>
      </View>

      {lib?.shades ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {productCopy.detailsTitle}
          </Text>
          <Text style={styles.caption}>{productCopy.detailsIntro}</Text>
          {lib.shades.map((fam) => (
            <View key={fam.family} style={styles.family}>
              <Text style={styles.eyebrow}>{fam.family}</Text>
              {fam.shades.map((s) => (
                <Text key={s.name} style={styles.body}>
                  {s.isNew ? <Text style={styles.newTag}>NEW </Text> : null}
                  <Text style={styles.bold}>{s.name}</Text> <Text style={styles.muted}>({s.undertone})</Text>
                </Text>
              ))}
            </View>
          ))}
        </View>
      ) : null}

      {lib?.whyLove?.length ? (
        <View style={styles.section}>
          <Text style={styles.eyebrow}>{productCopy.whyLoveTitle}</Text>
          {lib.whyLove.map((w) => (
            <View key={w.title} style={styles.outline}>
              <Text style={styles.outlineTitle}>{w.title}</Text>
              <Text style={styles.caption}>{w.body}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.section} onLayout={mark('Ingredients')}>
        {lib?.ingredients.length ? (
          <>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              {productCopy.keyIngredientsTitle}
            </Text>
            {lib.ingredients.map((ing) => {
              const note = noted.find((n) => n.label.toLowerCase() === ing.name.toLowerCase())?.note;
              return (
                <View key={ing.name} style={styles.ingRow}>
                  <View style={styles.ingText}>
                    <Text style={styles.label}>{ing.name}</Text>
                    <Text style={styles.caption}>{note?.role ?? ing.role}</Text>
                  </View>
                  {note ? <EvidenceDots evidence={note.evidence} /> : null}
                </View>
              );
            })}
          </>
        ) : null}

        <Pressable
          onPress={() => setShowAll((open) => !open)}
          accessibilityRole="button"
          accessibilityState={{ expanded: showAll }}
          style={[styles.ingCard, { boxShadow: g.shadowPaper }]}
        >
          <View style={styles.ingSun} />
          <Text style={styles.ingButton}>{showAll ? productCopy.hide : productCopy.seeIngredients}</Text>
        </Pressable>
        {showAll ? (
          <>
            <Text style={styles.body}>{product.ingredients.join(', ')}</Text>
            {product.mayContain ? (
              <Text style={styles.caption}>
                {productCopy.mayContain} {product.mayContain.join(', ')}
              </Text>
            ) : null}
            <Text style={styles.caption}>{productCopy.listNote}</Text>
          </>
        ) : null}
      </View>

      {lib?.howToUse?.length ? (
        <View style={styles.section}>
          <Text style={styles.eyebrow}>{productCopy.howToTitle}</Text>
          {lib.howToUse.map((step) => (
            <Text key={step} style={styles.body}>
              {'•  '}
              {step}
            </Text>
          ))}
        </View>
      ) : null}

      {lib?.safety ? (
        <View style={styles.safety}>
          <Icon name="shield" size={sizes.icon.large} color={c.brand} />
          <View style={styles.ingText}>
            <Text style={styles.label}>{productCopy.safetyTitle}</Text>
            <Text style={styles.body}>{lib.safety}</Text>
          </View>
        </View>
      ) : null}

      <View>
        <ListRow
          label={productCopy.noteRow}
          detail={noted.length ? productCopy.noteCount(noted.length) : undefined}
          onPress={() => router.push('/explore/ingredients')}
        />
        {lib?.links.length ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              {productCopy.relatedTitle}
            </Text>
            {/* Admin guidance that isn't published yet has no page, so its row is left out */}
            {lib.links
              .filter((l) => l.group === 'quiz' || articleIdForGuidance(l.id))
              .map((l) => (
                <ListRow
                  key={l.id}
                  label={l.title}
                  onPress={() => {
                    const articleId = articleIdForGuidance(l.id);
                    router.push(articleId ? `/explore/article/${articleId}` : '/quiz/q1_areas');
                  }}
                />
              ))}
          </View>
        ) : null}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          {productCopy.whereTitle}
        </Text>
        {storeLinks(product).map((link) => (
          <ListRow
            key={link.store}
            label={link.checked ? productCopy.viewAt(link.store) : productCopy.searchAt(link.store)}
            onPress={() => Linking.openURL(link.url)}
          />
        ))}
        <Text style={styles.caption}>{productCopy.whereNote}</Text>
      </View>

      {similar.length ? (
        <View style={styles.section} onLayout={mark('Similar')}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {productCopy.similarTitle}
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.row}>
            {similar.map((p) => (
              <ProductTile key={p.id} product={p} width={150} fits={mayFit(p, answers)} onPress={() => router.push(`/explore/product/${p.id}`)} />
            ))}
          </ScrollView>
        </View>
      ) : null}

      <View style={styles.trust}>
        {productCopy.trust.map((t) => (
          <View key={t.title} style={styles.outlineRow}>
            <Icon name={t.icon} size={sizes.icon.large} color={c.brand} />
            <View style={styles.ingText}>
              <Text style={styles.outlineTitle}>{t.title}</Text>
              <Text style={styles.caption}>{t.body}</Text>
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.caption}>{productCopy.infoOnly}</Text>
    </Screen>
  );
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function Fact({ label, value }: { label: string; value: string }) {
  const styles = useStyles();
  return (
    <View style={styles.fact}>
      <Text style={styles.caption}>{label}</Text>
      <Text style={styles.label}>{value}</Text>
    </View>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  tabsBleed: {
    marginHorizontal: -layout.screenEdge,
    marginTop: -space[16],
    borderBottomWidth: stroke.default,
    borderBottomColor: c.border,
  },
  tabs: {
    paddingHorizontal: space[8],
  },
  tab: {
    minHeight: layout.minTouchTarget,
    minWidth: layout.minTouchTarget,
    paddingHorizontal: space[12],
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: c.brand,
  },
  tabText: {
    ...type.label,
    color: c.inkMuted,
  },
  tabTextActive: {
    color: c.brand,
  },
  titleBlock: {
    gap: space[8],
  },
  brandLink: {
    alignSelf: 'flex-start',
    minHeight: space[24],
  },
  brand: {
    ...type.body,
    color: c.brand,
    textDecorationLine: 'underline',
  },
  name: {
    ...type.heading,
    fontSize: 28,
    lineHeight: 32,
    color: c.brand,
  },
  fitTag: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[4],
    paddingHorizontal: space[8],
    paddingVertical: space[4],
    borderRadius: radius.small,
    backgroundColor: c.brand,
  },
  fitTagText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.onBrand,
  },
  hero: {
    paddingVertical: space[32],
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: radius.medium + space[8],
    backgroundColor: c.surfaceWarm,
  },
  // Decorative shapes behind the art, never behind text
  heroSun: {
    position: 'absolute',
    left: -space[48],
    bottom: -space[48],
    width: space[48] * 4,
    height: space[48] * 4,
    borderRadius: radius.pill,
    backgroundColor: g.clay,
  },
  heroArch: {
    position: 'absolute',
    right: space[24],
    bottom: -space[16],
    width: space[48] * 2.5,
    height: space[48] * 4,
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    backgroundColor: g.olive,
  },
  window: {
    width: '55%',
    aspectRatio: 3 / 4,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: radius.medium,
    borderBottomRightRadius: radius.medium,
    borderWidth: space[8],
    borderColor: g.paper,
    backgroundColor: c.surfaceWarm,
    boxShadow: g.shadowShape,
  },
  heroArt: {
    width: '80%',
    height: '80%',
  },
  factGrid: {
    flexDirection: 'row',
    gap: space[12],
  },
  fact: {
    flex: 1,
    gap: space[4],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surfaceWarm,
  },
  shadeBox: {
    gap: space[8],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surface,
    borderWidth: stroke.default,
    borderColor: c.border,
  },
  card: {
    gap: space[8],
    padding: layout.insideComponent,
    borderRadius: radius.medium + space[4],
    backgroundColor: c.surface,
  },
  cardTitle: {
    ...type.heading,
    fontSize: 22,
    color: c.brand,
  },
  reason: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[8],
  },
  reasonMark: {
    width: space[24],
    height: space[24],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.brand,
  },
  inlineLink: {
    alignSelf: 'flex-start',
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  section: {
    gap: space[12],
  },
  sectionTitle: {
    ...type.heading,
    color: c.brand,
  },
  highlightGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: space[16],
  },
  highlight: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[8],
    paddingRight: space[8],
  },
  badge: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge0: { backgroundColor: g.waveBlue },
  badge1: { backgroundColor: g.clay },
  badge2: { backgroundColor: g.green },
  badge3: { backgroundColor: g.olive },
  highlightText: {
    flex: 1,
    ...type.caption,
    fontWeight: '600',
    color: c.ink,
  },
  about: {
    ...type.body,
    color: c.ink,
  },
  bold: {
    fontWeight: '700',
  },
  muted: {
    color: c.inkMuted,
  },
  newTag: {
    fontSize: 12,
    fontWeight: '700',
    color: c.highlight,
  },
  family: {
    gap: space[4],
  },
  eyebrow: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.inkMuted,
  },
  outline: {
    gap: space[4],
    padding: space[12],
    borderRadius: radius.medium,
    borderWidth: 1.5,
    borderColor: c.border,
  },
  outlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    padding: space[12],
    borderRadius: radius.medium,
    borderWidth: 1.5,
    borderColor: c.border,
  },
  outlineTitle: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.brand,
  },
  ingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    paddingVertical: space[8],
    borderBottomWidth: stroke.default,
    borderBottomColor: c.border,
  },
  ingText: {
    flex: 1,
    gap: space[4],
  },
  ingCard: {
    height: space[48] * 3,
    borderRadius: radius.medium + space[8],
    overflow: 'hidden',
    backgroundColor: g.clay,
    justifyContent: 'flex-end',
    padding: space[16],
  },
  ingSun: {
    position: 'absolute',
    right: -space[32],
    top: -space[32],
    width: space[48] * 3,
    height: space[48] * 3,
    borderRadius: radius.pill,
    backgroundColor: g.orange,
  },
  ingButton: {
    ...type.label,
    textAlign: 'center',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.ink,
    backgroundColor: c.surface,
    borderRadius: radius.pill,
    paddingVertical: space[12],
    overflow: 'hidden',
  },
  safety: {
    flexDirection: 'row',
    gap: space[12],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surfaceWarm,
  },
  trust: {
    gap: space[8],
  },
  bleed: {
    marginHorizontal: -layout.screenEdge,
  },
  row: {
    gap: space[12],
    paddingHorizontal: layout.screenEdge,
    paddingVertical: space[8],
  },
  label: {
    ...type.label,
    color: c.ink,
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
