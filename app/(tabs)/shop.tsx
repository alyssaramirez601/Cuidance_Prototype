import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SMALL_SHAPE_MAX_SCALE, Text } from '@/components/Text';

import { Appear } from '@/components/Appear';
import { DisclosureLabel } from '@/components/DisclosureLabel';
import { Icon, type IconName } from '@/components/Icon';
import { Note } from '@/components/Note';
import { PartnerOfferCard } from '@/components/PartnerOfferCard';
import { PartnerTile } from '@/components/PartnerTile';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { Toast } from '@/components/Toast';
import { fontFamily, layout, letterSpacing, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { partnerCollections, partnerOffers, partnerProducts, partnerWorkshops, shopCopy, type PartnerOffer } from '@/data/partnerContent';
import { collectionProducts, copyCode } from '@/lib/shop';

type Filter = 'all' | 'offers' | 'collections' | 'workshops';

const FILTERS: { key: Filter; icon: IconName; tint: 'clay' | 'orange' | 'olive' | 'waveBlue' }[] = [
  { key: 'all', icon: 'partners', tint: 'clay' },
  { key: 'offers', icon: 'shop', tint: 'orange' },
  { key: 'collections', icon: 'list', tint: 'olive' },
  { key: 'workshops', icon: 'play', tint: 'waveBlue' },
];

// Partners (was Shop), Dec 1 blend: Ulta's Deals layout for partner content, kept calm on purpose.
// Cuidance is a partnership space, not a storefront: no checkout, no prices, every item labeled
// Partner content or Sponsored, and workshops come first in the banner rather than discounts
export default function PartnersScreen() {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>('all');
  const [toast, setToast] = useState('');

  async function onOffer(offer: PartnerOffer) {
    const copied = offer.code ? await copyCode(offer.code) : false;
    setToast(copied && offer.code ? shopCopy.codeCopied(offer.code) : shopCopy.noSite);
  }
  const openProduct = (id: string) => router.push({ pathname: '/shop/product/[id]', params: { id } });
  const openCollection = (id: string) => router.push({ pathname: '/shop/collection/[id]', params: { id } });
  const show = (f: Filter) => filter === 'all' || filter === f;

  return (
    <Screen>
      <View style={styles.titleRow}>
        <Text style={styles.title} accessibilityRole="header">
          {shopCopy.title}
        </Text>
        <Pressable onPress={() => router.push('/search')} accessibilityRole="button" accessibilityLabel="Search" style={styles.iconButton}>
          <Icon name="search" size={sizes.icon.large} color={c.brand} />
        </Pressable>
        <Pressable onPress={() => router.navigate('/saved')} accessibilityRole="button" accessibilityLabel="Saved" style={styles.iconButton}>
          <Icon name="heart" size={sizes.icon.large} color={c.brand} />
        </Pressable>
      </View>
      <Text style={styles.notice}>{shopCopy.notice}</Text>
      <Text style={styles.sample}>{shopCopy.sampleNote}</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.filters} accessibilityRole="tablist">
        {FILTERS.map((f) => {
          const on = filter === f.key;
          return (
            <Pressable
              key={f.key}
              onPress={() => setFilter(f.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={shopCopy.filters[f.key]}
              style={styles.filter}
            >
              <View style={[styles.circle, { backgroundColor: g[f.tint], boxShadow: g.shadowLift }, on && styles.circleOn]}>
                <Icon name={f.icon} size={sizes.icon.large} color={c.ink} />
              </View>
              <Text style={[styles.filterLabel, on && styles.filterLabelOn]} maxFontSizeMultiplier={SMALL_SHAPE_MAX_SCALE}>{shopCopy.filters[f.key]}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {toast ? toast === shopCopy.noSite ? <Note text={toast} /> : <Toast type="success" message={toast} /> : null}

      {filter === 'all' ? (
        <Appear>
          <View style={[styles.hero, { boxShadow: g.shadowPaper }]}>
            <View style={styles.heroSun} />
            <View style={styles.heroArch} />
            <View style={styles.heroLabel}>
              <DisclosureLabel type="partner" />
            </View>
            <Text style={styles.heroEyebrow}>{shopCopy.heroEyebrow}</Text>
            <Text style={styles.heroTitle}>{shopCopy.heroTitle}</Text>
            <Text style={styles.heroBody}>{shopCopy.heroBody}</Text>
            <Pressable onPress={() => setFilter('workshops')} accessibilityRole="button" style={styles.heroButton}>
              <Text style={styles.heroButtonText}>{shopCopy.heroAction}</Text>
            </Pressable>
          </View>
        </Appear>
      ) : null}

      {show('workshops') ? (
        <View style={styles.section}>
          <SectionHeader title={shopCopy.workshopsRow} />
          {filter === 'workshops' ? <Text style={styles.sample}>{shopCopy.workshopsIntro}</Text> : null}
          {partnerWorkshops.map((w, i) => (
            <Pressable key={w.id} onPress={() => setToast(shopCopy.noSite)} accessibilityRole="button" accessibilityLabel={`${w.title}, ${w.meta}`} style={[styles.workshop, { boxShadow: g.shadowLift }]}>
              <View style={[styles.workshopArt, { backgroundColor: g[FILTERS[(i + 1) % 4].tint] }]}>
                <Image source={w.image} style={styles.workshopImage} contentFit="contain" accessible={false} accessibilityLabel="" />
              </View>
              <View style={styles.flex}>
                <DisclosureLabel type={w.label} />
                <Text style={styles.cardTitle}>{w.title}</Text>
                <Text style={styles.sample}>{w.meta}</Text>
              </View>
              <Icon name="chevron" size={sizes.icon.medium} color={c.inkMuted} />
            </Pressable>
          ))}
        </View>
      ) : null}

      {show('collections') ? (
        <View style={styles.section}>
          <SectionHeader title={shopCopy.collectionsRow} />
          {filter === 'collections' ? <Text style={styles.sample}>{shopCopy.collectionsIntro}</Text> : null}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.row}>
            {partnerCollections.map((collection) => {
              const items = collectionProducts(collection);
              return (
                <PartnerTile
                  key={collection.id}
                  title={collection.name}
                  detail={shopCopy.collectionCount(items.length, collection.detail)}
                  image={items[0].image}
                  onPress={() => openCollection(collection.id)}
                />
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      {show('offers') ? (
        <View style={styles.section}>
          <SectionHeader title={shopCopy.offersRow} />
          {partnerOffers.map((offer) => (
            <PartnerOfferCard
              key={offer.id}
              label={offer.label}
              eyebrow={shopCopy.kinds[offer.kind]}
              title={offer.title}
              meta={offer.meta}
              image={offer.image}
              code={offer.code}
              codeLabel={shopCopy.codeLabel}
              actionLabel={offer.code ? shopCopy.copyCode : shopCopy.openSite}
              onAction={() => onOffer(offer)}
            />
          ))}
        </View>
      ) : null}

      {filter === 'all' ? (
        <View style={styles.section}>
          <SectionHeader title={shopCopy.productsRow} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.row}>
            {partnerProducts.map((product) => (
              <PartnerTile key={product.id} title={product.name} detail={product.brand} image={product.image} onPress={() => openProduct(product.id)} />
            ))}
          </ScrollView>
        </View>
      ) : null}
    </Screen>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    ...type.display,
    color: c.brand,
  },
  iconButton: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notice: {
    ...type.body,
    color: c.ink,
  },
  sample: {
    ...type.caption,
    color: c.inkMuted,
  },
  bleed: {
    marginHorizontal: -layout.screenEdge,
    flexGrow: 0,
  },
  filters: {
    gap: space[12],
    paddingHorizontal: layout.screenEdge,
    paddingVertical: space[8],
  },
  filter: {
    width: space[48] + space[32],
    alignItems: 'center',
    gap: space[8],
  },
  circle: {
    width: space[48] + space[16],
    height: space[48] + space[16],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Selected shows a ring and a bold label, not color alone
  circleOn: {
    borderWidth: stroke.strong,
    borderColor: c.brand,
  },
  filterLabel: {
    ...type.caption,
    color: c.ink,
  },
  filterLabelOn: {
    fontWeight: '700',
    color: c.brand,
  },
  hero: {
    gap: space[8],
    padding: space[24],
    borderRadius: radius.medium + space[8],
    overflow: 'hidden',
    backgroundColor: c.partner,
  },
  heroSun: {
    position: 'absolute',
    right: -space[48],
    top: -space[48],
    width: space[48] * 3 + space[12],
    height: space[48] * 3 + space[12],
    borderRadius: radius.pill,
    backgroundColor: g.terracottaBold,
    opacity: 0.55,
  },
  heroArch: {
    position: 'absolute',
    right: space[24],
    bottom: -space[48],
    width: space[48] * 2,
    height: space[48] * 2 + space[24],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    backgroundColor: g.orange,
  },
  heroLabel: {
    alignSelf: 'flex-start',
    backgroundColor: c.partnerSurface,
    borderRadius: radius.small,
  },
  heroEyebrow: {
    ...type.caption,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: letterSpacing.eyebrow,
    color: c.partnerSurface,
  },
  heroTitle: {
    fontFamily: fontFamily.display,
    fontSize: type.heading.fontSize,
    lineHeight: type.heading.lineHeight,
    color: c.partnerSurface,
    maxWidth: '70%',
  },
  heroBody: {
    ...type.body,
    color: c.partnerSurface,
    maxWidth: '68%',
  },
  heroButton: {
    alignSelf: 'flex-start',
    minHeight: layout.minTouchTarget,
    paddingHorizontal: space[24],
    marginTop: space[4],
    borderRadius: radius.pill,
    justifyContent: 'center',
    backgroundColor: c.partnerSurface,
  },
  heroButtonText: {
    ...type.label,
    color: c.partner,
  },
  section: {
    gap: space[12],
  },
  row: {
    gap: space[12],
    paddingHorizontal: layout.screenEdge,
    paddingVertical: space[8],
  },
  workshop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    padding: space[12],
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  workshopArt: {
    width: space[48] + space[8],
    height: space[48] + space[8],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: radius.small,
    borderBottomRightRadius: radius.small,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workshopImage: {
    width: '80%',
    height: '80%',
  },
  flex: {
    flex: 1,
    gap: space[4],
  },
  cardTitle: {
    ...type.label,
    color: c.ink,
  },
}));
