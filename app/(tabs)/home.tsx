import { useFocusEffect, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { useNotificationsMenu } from '@/components/NotificationsMenu';
import { Appear } from '@/components/Appear';
import { CareAreaTile } from '@/components/CareAreaTile';
import { Chip } from '@/components/Chip';
import { ContinuationBand } from '@/components/ContinuationBand';
import { DisclosureLabel } from '@/components/DisclosureLabel';
import { EditorialProductCard } from '@/components/EditorialProductCard';
import { EmptyState } from '@/components/EmptyState';
import { FeatureCard } from '@/components/FeatureCard';
import { GuideRow } from '@/components/GuideRow';
import { HomeHeader } from '@/components/HomeHeader';
import { Icon, type IconName } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { LoadError } from '@/components/LoadError';
import { LoadingState } from '@/components/LoadingState';
import { PartnerHighlightCard } from '@/components/PartnerHighlightCard';
import { ProductTile } from '@/components/ProductTile';
import { Screen } from '@/components/Screen';
import { SearchBar } from '@/components/SearchBar';
import { SectionHeader } from '@/components/SectionHeader';
import { Sheet } from '@/components/Sheet';
import { Skeleton } from '@/components/Skeleton';
import { SwipeRow } from '@/components/SwipeRow';
import { layout, letterSpacing, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { homeCopy, partnerPlaceholders } from '@/data/appCopy';
import { departments } from '@/data/categories';
import { articles } from '@/data/education';
import { exploreCopy, productsCopy } from '@/data/exploreCopy';
import { careArt, featureArt, headerArt, homeArtRatio, homeCareDepartments, partnerArt } from '@/data/homeArt';
import { adminHighlights } from '@/data/adminContent';
import { partnerProducts } from '@/data/partnerContent';
import { useAuth } from '@/hooks/useAuth';
import { firstNameFrom } from '@/lib/auth';
import { articleArt, productsFor } from '@/lib/explore';
import { homeDataFrom, homeState, type HomeData } from '@/lib/homeState';
import { mayFit, sortProducts } from '@/lib/fit';
import { loadSettings } from '@/lib/profile';
import { loadAllAnswers } from '@/lib/quizAnswers';
import { pickedAreas } from '@/lib/quizFlow';
import { listSavedResults } from '@/lib/savedResults';

type State = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; data: HomeData };

// Home shows the first three guides; "See all" opens every one in Education (Alyssa, Nov 25)
const GUIDES_ON_HOME = 3;
// Index of "Show Partner Highlights on Home" in privacyCopy.toggles
const PARTNERS_ON_HOME = 1;
// Text size where the four care tiles become a two-by-two grid
const CARE_GRID_AT_FONT_SCALE = 1.3;

function greetingFor(hour: number): string {
  if (hour < 12) return homeCopy.morning;
  if (hour < 18) return homeCopy.afternoon;
  return homeCopy.evening;
}

export default function HomeScreen() {
  const { session } = useAuth();
  if (!session) {
    return <LoadingState label={homeCopy.loading} />;
  }
  return <HomeContent userId={session.user.id} name={firstNameFrom(session.user.user_metadata)} />;
}

// Home v2 "Editorial Care" (Nov 25, 2026). Section order: header, search, your guidance, care areas,
// pick up where you left off, for you, guides and tips, partner highlights. All data and destinations
// are the ones Home already used; lib/homeState.ts decides what the feature card and band show
function HomeContent({ userId, name }: { userId: string; name: string }) {
  const styles = useStyles();
  const { open: openNotifications } = useNotificationsMenu();
  const router = useRouter();
  const { scheme } = useTheme();
  const [state, setState] = useState<State>({ status: 'loading' });
  // Privacy & trust › "Show Partner Highlights on Home" (second toggle). On until someone turns it off
  const [showPartners, setShowPartners] = useState(true);

  const load = useCallback(async () => {
    const [answers, saved, privacy] = await Promise.all([
      loadAllAnswers(userId),
      listSavedResults(userId),
      loadSettings('privacy', userId),
    ]);
    setShowPartners(privacy[PARTNERS_ON_HOME] !== false);
    if (!answers.ok || !saved.ok) {
      setState({ status: 'error', message: homeCopy.loadError });
      return;
    }
    setState({ status: 'ready', data: homeDataFrom(answers.answers, saved.results) });
  }, [userId]);

  // Refreshes when someone comes back to Home, so a new save or answer shows up
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const top = (
    <>
      <HomeHeader
        greeting={greetingFor(new Date().getHours())}
        name={name}
        onProfilePress={() => router.navigate('/profile')}
        onNotificationsPress={openNotifications}
        notificationsLabel={exploreCopy.notifications}
        accentArt={headerArt?.[scheme]}
      />
      <SearchBar showIcons={false} />
      <Shortcuts />
      <CategoryChips />
    </>
  );

  if (state.status === 'loading') {
    return (
      <Screen>
        {top}
        <HomeSkeleton />
      </Screen>
    );
  }

  if (state.status === 'error') {
    return (
      <Screen>
        {top}
        <LoadError message={state.message} onRetry={load} />
      </Screen>
    );
  }

  const data = state.data;
  return (
    <Screen>
      {top}
      {/* Dec 1 audit: personal guidance comes first, then learning, and partner content sits lower */}
      <Appear order={2}>
        <GuidanceFeature data={data} />
      </Appear>
      <Appear order={2} style={styles.section}>
        <PromoCarousel showPartners={showPartners} />
      </Appear>
      <Appear order={3} style={styles.section}>
        <CareAreas />
      </Appear>
      <Appear order={4} style={styles.section}>
        <PickUp data={data} />
      </Appear>
      <Appear order={5} style={styles.section}>
        <ForYou data={data} />
      </Appear>
      <Appear order={6} style={styles.section}>
        <SectionHeader title={homeCopy.guidesTitle} actionLabel={homeCopy.seeAll} onAction={() => router.push('/explore/education')} />
        <View>
          {articles.slice(0, GUIDES_ON_HOME).map((article, index) => (
            <GuideRow
              key={article.id}
              title={article.title}
              eyebrow={`${article.kind} · ${homeCopy.readTime(article.minutes)}`}
              art={articleArt(article.id)}
              onPress={() => router.push(`/explore/article/${article.id}`)}
              divider={index < GUIDES_ON_HOME - 1}
            />
          ))}
        </View>
      </Appear>
      <Appear order={7} style={styles.section}>
        <NeedGuidance />
      </Appear>
      {showPartners ? (
        <Appear order={8} style={styles.partners}>
          <PartnerHighlights />
        </Appear>
      ) : null}
    </Screen>
  );
}

// Ulta's round shortcut buttons under the greeting (Dec 1 blend)
// Dec 1 blend: Ulta's category chips under the search bar, one per department
function CategoryChips() {
  const styles = useStyles();
  const router = useRouter();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleedRow} contentContainerStyle={styles.chipRow}>
      {departments.map((department) => (
        <Chip
          key={department.id}
          label={department.label}
          onPress={() => router.push({ pathname: '/explore/department/[id]', params: { id: department.id } })}
        />
      ))}
    </ScrollView>
  );
}

// Dec 1 blend: Sephora's swipeable promo card, pointed at learning instead of sales.
// The workshop card keeps its Partner label so it never reads as guidance
function PromoCarousel({ showPartners }: { showPartners: boolean }) {
  const styles = useStyles();
  const c = useColors();
  const { g, scheme } = useTheme();
  const router = useRouter();
  // Measured from the row itself: on the web the window is wider than the phone frame
  const [cardWidth, setCardWidth] = useState(0);
  const [page, setPage] = useState(0);
  // Learning cards first and the labeled partner card last, or left out when Privacy & trust turns it off
  const cards = [
    { key: 'ingredients', eyebrow: homeCopy.promo.learnTag, title: homeCopy.promo.ingredients, button: homeCopy.promo.ingredientsButton, tint: c.successSurface, art: careArt.skin?.[scheme], go: () => router.push('/explore/ingredients') },
    { key: 'shades', eyebrow: homeCopy.promo.learnTag, title: homeCopy.promo.shades, button: homeCopy.promo.shadesButton, tint: c.surfaceWarm, art: careArt.makeup?.[scheme], go: () => router.push('/explore/article/shades-every-tone') },
    { key: 'workshops', eyebrow: homeCopy.promo.partnerTag, title: homeCopy.promo.workshops, button: homeCopy.promo.workshopsButton, tint: c.partnerSurface, art: partnerArt?.[scheme], go: () => router.navigate('/shop') },
  ].filter((card) => showPartners || card.key !== 'workshops');
  return (
    <View style={styles.promoWrap} onLayout={(e) => setCardWidth(e.nativeEvent.layout.width)}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.promoRow}
        onScroll={(e) => cardWidth && setPage(Math.round(e.nativeEvent.contentOffset.x / cardWidth))}
        scrollEventThrottle={64}
      >
        {cardWidth === 0 ? null : cards.map((card) => (
          <Pressable
            key={card.key}
            onPress={card.go}
            accessibilityRole="button"
            accessibilityLabel={`${card.eyebrow}. ${card.title}`}
            style={[styles.promoPage, { width: cardWidth }]}
          >
            <View style={[styles.promoCard, { width: cardWidth - space[8], backgroundColor: card.tint, boxShadow: g.shadowLift }]}>
            <View style={[styles.promoText, { width: (cardWidth - space[8]) * 0.62 }]}>
              <Text style={[styles.promoEyebrow, card.key === 'workshops' && styles.promoPartner]}>{card.eyebrow}</Text>
              <Text style={styles.promoTitle}>{card.title}</Text>
              <View style={styles.promoButton}>
                <Text style={styles.promoButtonText}>{card.button}</Text>
                <Icon name="arrow" size={sizes.icon.small} color={c.onBrand} />
              </View>
            </View>
            {/* Every size in points, nothing left to flex: on iPhone the text took the whole card and pushed the art out */}
            {card.art ? <Image source={card.art} style={[styles.promoArt, { width: (cardWidth - space[8]) * 0.38 }]} contentFit="contain" contentPosition="right bottom" accessible={false} accessibilityLabel="" /> : null}
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.dots} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {cards.map((card, i) => (
          <View key={card.key} style={[styles.dot, i === page && styles.dotOn]} />
        ))}
      </View>
    </View>
  );
}

function Shortcuts() {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const items: { key: string; label: string; icon: IconName; go: () => void }[] = [
    { key: 'result', label: homeCopy.shortcuts.result, icon: 'quiz', go: () => router.push('/quiz/result') },
    { key: 'lists', label: homeCopy.shortcuts.lists, icon: 'list', go: () => router.navigate('/saved') },
    { key: 'scan', label: homeCopy.shortcuts.scan, icon: 'scan', go: () => router.push('/explore/scan') },
  ];
  return (
    <View style={styles.shortcuts}>
      {items.map((it) => (
        <Pressable key={it.key} onPress={it.go} accessibilityRole="button" accessibilityLabel={it.label} style={[styles.shortcut, { boxShadow: g.shadowLift }]}>
          <View style={styles.shortcutCircle}>
            <Icon name={it.icon} size={sizes.icon.large} color={c.brand} />
          </View>
          <Text style={styles.shortcutLabel}>{it.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

// Sephora's "Need a little guidance?" tiles (Dec 1 blend), each opening a guide
function NeedGuidance() {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const router = useRouter();
  const tiles: { key: string; label: string; icon: IconName; tint: string; go: () => void }[] = [
    { key: 'ingredients', label: homeCopy.need.ingredients, icon: 'flask', tint: g.olive, go: () => router.push('/explore/ingredients') },
    { key: 'shades', label: homeCopy.need.shades, icon: 'swatch', tint: g.clay, go: () => router.push('/explore/article/shades-every-tone') },
    { key: 'label', label: homeCopy.need.label, icon: 'book', tint: g.waveBlue, go: () => router.push('/explore/article/read-a-label') },
    { key: 'new', label: homeCopy.need.newProduct, icon: 'sun', tint: g.green, go: () => router.push('/explore/article/new-product') },
  ];
  return (
    <>
      <SectionHeader title={homeCopy.needTitle} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleedRow} contentContainerStyle={styles.needRow}>
        {tiles.map((t) => (
          <Pressable key={t.key} onPress={t.go} accessibilityRole="button" accessibilityLabel={t.label} style={[styles.needTile, { boxShadow: g.shadowLift }]}>
            <Text style={styles.needLabel}>{t.label}</Text>
            <View style={[styles.needIcon, { backgroundColor: t.tint }]}>
              <Icon name={t.icon} size={sizes.icon.large} color={c.ink} />
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </>
  );
}


function GuidanceFeature({ data }: { data: HomeData }) {
  const router = useRouter();
  const { scheme } = useTheme();
  const { feature } = homeState(data);
  if (feature.kind === 'result') {
    return (
      <FeatureCard
        eyebrow={homeCopy.yourResult}
        title={feature.result.name || homeCopy.yourResult}
        body={feature.result.subtitle || homeCopy.revisit}
        actionLabel={homeCopy.viewResult}
        onPress={() => router.push(`/saved/${feature.result.id}`)}
        art={featureArtFor(feature.area, scheme)}
        artRatio={homeArtRatio.feature}
      />
    );
  }
  if (feature.kind === 'quiz' && feature.started) {
    return (
      <FeatureCard
        eyebrow={homeCopy.continueEyebrow}
        title={homeCopy.resumeTitle}
        body={homeCopy.questionsLeft(feature.questionsLeft)}
        actionLabel={homeCopy.resumeButton}
        onPress={() => router.push(`/quiz/${feature.nextQuestionId}`)}
        art={featureArtFor(null, scheme)}
        artRatio={homeArtRatio.feature}
      />
    );
  }
  // Someone who hasn't answered anything yet, or has no question left and no saved result.
  // Same destinations as before: the next question, or the first
  const questionId = feature.kind === 'quiz' ? feature.nextQuestionId : feature.questionId;
  return (
    <FeatureCard
      eyebrow={homeCopy.startEyebrow}
      title={homeCopy.getGuidance}
      body={homeCopy.getGuidanceDetail}
      actionLabel={homeCopy.startGuidance}
      onPress={() => router.push(`/quiz/${questionId}`)}
      art={featureArtFor(null, scheme)}
      artRatio={homeArtRatio.feature}
    />
  );
}

// The feature card's artwork, or nothing: with no approved file yet the slot stays empty, so the
// card shows no temporary shapes (Alyssa, Nov 25). The final art is transparent, sits in the card's
// bottom-right corner and is cropped by the card's edges
function featureArtFor(area: Parameters<typeof featureArt>[0], scheme: 'light' | 'dark') {
  const art = featureArt(area);
  if (!art) return undefined;
  return <Image source={art[scheme]} style={featureImageStyle} contentFit="cover" contentPosition="right bottom" accessible={false} accessibilityLabel="" />;
}

const featureImageStyle = { width: '100%', height: '100%' } as const;

function CareAreas() {
  const styles = useStyles();
  const router = useRouter();
  const { scheme } = useTheme();
  const { fontScale } = useWindowDimensions();
  const columns = fontScale >= CARE_GRID_AT_FONT_SCALE ? 2 : 4;
  const tiles = homeCareDepartments
    .map((id) => departments.find((department) => department.id === id))
    .filter((department) => department !== undefined);
  const rows: (typeof tiles)[] = [];
  for (let index = 0; index < tiles.length; index += columns) rows.push(tiles.slice(index, index + columns));
  return (
    <>
      <SectionHeader title={homeCopy.careTitle} actionLabel={homeCopy.viewAll} onAction={() => router.navigate('/explore')} />
      <View style={styles.careGrid}>
        {rows.map((row) => (
          <View key={row.map((department) => department.id).join()} style={styles.careRow}>
            {row.map((department) => (
              <CareAreaTile
                key={department.id}
                label={department.label}
                art={careArt[department.id][scheme]}
                onPress={() => router.push({ pathname: '/explore/department/[id]', params: { id: department.id } })}
              />
            ))}
          </View>
        ))}
      </View>
    </>
  );
}

function PickUp({ data }: { data: HomeData }) {
  const router = useRouter();
  const { continueSlot } = homeState(data);
  const attributes = { label: homeCopy.attributesTitle, detail: homeCopy.attributesDetail, onPress: () => router.push('/profile/attributes') };
  return (
    <>
      <SectionHeader title={homeCopy.resumeEyebrow} />
      {continueSlot.kind === 'quiz' ? (
        <ContinuationBand
          icon="help"
          title={homeCopy.resumeTitle}
          detail={homeCopy.questionsLeft(continueSlot.questionsLeft)}
          actionLabel={homeCopy.resumeButton}
          onPress={() => router.push(`/quiz/${continueSlot.nextQuestionId}`)}
          secondary={attributes}
        />
      ) : (
        <ContinuationBand icon="profile" title={attributes.label} detail={attributes.detail} onPress={attributes.onPress} />
      )}
    </>
  );
}

function ForYou({ data }: { data: HomeData }) {
  const router = useRouter();
  // Best fit first, and only the ones that may fit carry the tag (Dec 1)
  const products = sortProducts(productsFor({ areas: pickedAreas(data.answers) }), 'fit', data.answers).slice(0, 8);
  const [first, ...rest] = products;
  return (
    <>
      <SectionHeader
        title={productsCopy.forYou}
        actionLabel={first ? homeCopy.seeAll : undefined}
        onAction={() => router.push({ pathname: '/explore/products', params: { forYou: '1' } })}
      />
      {first ? (
        <>
          <EditorialProductCard product={first} onPress={() => router.push(`/explore/product/${first.id}`)} />
          {rest.length ? (
            <SwipeRow title={productsCopy.forYou} header={<></>}>
              {rest.map((product) => (
                <ProductTile key={product.id} product={product} width={150} fits={mayFit(product, data.answers)} onPress={() => router.push(`/explore/product/${product.id}`)} />
              ))}
            </SwipeRow>
          ) : null}
        </>
      ) : (
        // No care areas picked yet: the same prompt and action Explore uses for this case
        <EmptyState body={exploreCopy.forYouPrompt} actionLabel={exploreCopy.takeQuiz} onAction={() => router.push('/quiz/q1_areas')} />
      )}
    </>
  );
}

// Sample partner content until real partners sign on. Always labeled Partner content.
// The chips change selection only, as before v2; filtering is a separate team decision
// Sample partner content until real partners sign on. Always labeled Partner content.
// The chips change selection only, as before v2; filtering is a separate team decision
function PartnerHighlights() {
  const styles = useStyles();
  const router = useRouter();
  const { scheme } = useTheme();
  const [partnerFilter, setPartnerFilter] = useState<string>(partnerPlaceholders.filters[0]);
  const [openId, setOpenId] = useState<string | null>(null);
  // The Admin Web's approved Partner Highlights (Dec 1). Drafts and items in review stay in the admin
  const approved = adminHighlights.filter((h) => h.status === 'Approved');
  const shown = partnerFilter === partnerPlaceholders.filters[0] ? approved : approved.filter((h) => h.label === partnerFilter);
  const opened = approved.find((h) => h.id === openId);
  return (
    <>
      <View style={styles.partnerHead}>
        <View style={styles.partnerTitle}>
          <SectionHeader title={partnerPlaceholders.title} tone="partnerBand" />
          <DisclosureLabel type="partner" />
        </View>
        {/* Its own slot beside the title, never behind text. Shapes are TEMPORARY until partner-accent art arrives */}
        <View style={styles.partnerArt} accessible={false}>
          {partnerArt ? (
            <Image source={partnerArt[scheme]} style={styles.featureImage} contentFit="cover" accessible={false} accessibilityLabel="" />
          ) : (
            <>
              <View style={styles.partnerSun} />
              <View style={styles.partnerArch} />
            </>
          )}
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.rowContent}>
        {partnerPlaceholders.filters.map((filter) => (
          <Chip key={filter} label={filter} state={filter === partnerFilter ? 'selected' : 'default'} onPress={() => setPartnerFilter(filter)} />
        ))}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.cardRow}>
        {shown.length === 0 ? <Text style={styles.placeholderNote}>{partnerPlaceholders.noneYet}</Text> : null}
        {shown.map((item, i) => (
          <PartnerHighlightCard
            key={item.id}
            brand={item.partner}
            name={item.title}
            image={partnerProducts[i % partnerProducts.length]?.image}
            onPress={() => setOpenId(item.id)}
          />
        ))}
      </ScrollView>
      <Text style={styles.placeholderNote}>{partnerPlaceholders.note}</Text>
      <ListRow label={partnerPlaceholders.seeAll} onPress={() => router.navigate('/shop')} />
      <Sheet visible={!!opened} title={opened?.preview?.title ?? opened?.title ?? ''} onClose={() => setOpenId(null)}>
        {opened ? (
          <View style={styles.highlightSheet}>
            <DisclosureLabel type={opened.label === 'Sponsored' ? 'sponsored' : 'partner'} />
            <Text style={styles.highlightBody}>{opened.preview?.text ?? partnerPlaceholders.noPreview}</Text>
            <Text style={styles.placeholderNote}>{partnerPlaceholders.fromLine(opened.partner, opened.disclosureType)}</Text>
            {opened.sourceApproval ? <Text style={styles.placeholderNote}>{opened.sourceApproval}</Text> : null}
          </View>
        ) : null}
      </Sheet>
    </>
  );
}

// Shaped like the sections that are loading, so nothing jumps when they arrive
function HomeSkeleton() {
  const styles = useStyles();
  return (
    <View style={styles.skeleton} accessible accessibilityRole="progressbar" accessibilityLabel={homeCopy.loading}>
      <Skeleton height={space[48] * 4} />
      <Skeleton height={space[32]} width="60%" shape="small" />
      <View style={styles.careRow}>
        <Skeleton height={space[48] * 2} width="23%" />
        <Skeleton height={space[48] * 2} width="23%" />
        <Skeleton height={space[48] * 2} width="23%" />
        <Skeleton height={space[48] * 2} width="23%" />
      </View>
      <Skeleton height={space[48] + space[32]} />
      <Skeleton height={space[32]} width="40%" shape="small" />
      <Skeleton height={space[48] * 3} />
    </View>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  highlightSheet: {
    gap: space[12],
  },
  highlightBody: {
    ...type.body,
    color: c.ink,
  },
  chipRow: {
    gap: space[8],
    paddingHorizontal: layout.screenEdge,
  },
  promoWrap: {
    gap: space[12],
  },
  promoRow: {
    paddingVertical: space[4],
  },
  promoPage: {
    paddingHorizontal: space[4],
  },
  promoCard: {
    flexDirection: 'row',
    minHeight: space[48] * 3,
    borderRadius: radius.medium,
    borderBottomRightRadius: space[48],
    overflow: 'hidden',
  },
  promoText: {
    gap: space[8],
    padding: space[16],
    justifyContent: 'center',
  },
  promoEyebrow: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.highlight,
  },
  promoPartner: {
    color: c.partner,
  },
  promoTitle: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  promoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: space[8],
    minHeight: layout.minTouchTarget,
    paddingHorizontal: space[16],
    borderRadius: radius.pill,
    backgroundColor: c.brand,
  },
  promoButtonText: {
    ...type.label,
    color: c.onBrand,
  },
  promoArt: {
    alignSelf: 'flex-end',
    height: space[48] * 3,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: space[8],
  },
  dot: {
    width: space[8],
    height: space[8],
    borderRadius: radius.pill,
    backgroundColor: c.border,
  },
  dotOn: {
    width: space[24],
    backgroundColor: c.brand,
  },
  // Dec 1 (Alyssa): three equal buttons across the full width, instead of small circles pushed right
  shortcuts: {
    flexDirection: 'row',
    gap: space[8],
  },
  shortcut: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[8],
    minHeight: layout.minTouchTarget + space[4],
    paddingHorizontal: space[8],
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  shortcutCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutLabel: {
    ...type.label,
    color: c.brand,
  },
  bleedRow: {
    marginHorizontal: -layout.screenEdge,
    flexGrow: 0,
  },
  needRow: {
    gap: space[12],
    paddingHorizontal: layout.screenEdge,
    paddingVertical: space[8],
  },
  needTile: {
    width: space[48] * 2 + space[16],
    height: space[48] * 2 + space[16],
    padding: space[12],
    justifyContent: 'space-between',
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  needLabel: {
    ...type.caption,
    fontWeight: '600',
    color: c.ink,
  },
  needIcon: {
    alignSelf: 'flex-end',
    width: space[32] + space[8],
    height: space[32] + space[8],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: radius.small,
    borderBottomRightRadius: radius.small,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // With the page's own 16 gap, sections sit 24 apart
  section: {
    gap: space[12],
    marginTop: space[8],
  },
  search: {
    minHeight: space[48] + space[8],
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[8],
    paddingHorizontal: space[16],
    borderRadius: radius.pill,
    borderWidth: stroke.default,
    borderColor: c.borderStrong,
    backgroundColor: c.surface,
  },
  focused: {
    outlineColor: c.accent,
    outlineStyle: 'solid',
    outlineWidth: stroke.strong,
  },
  searchText: {
    ...type.body,
    flex: 1,
    color: c.inkMuted,
  },
  featureImage: {
    width: '100%',
    height: '100%',
  },
  careGrid: {
    gap: space[8],
  },
  careRow: {
    flexDirection: 'row',
    gap: space[8],
  },
  // A smaller inset card (refined Nov 25), so commerce reads as its own section without outweighing
  // the guidance above it. Its rows still scroll to the screen edges
  partners: {
    gap: space[12],
    overflow: 'hidden',
    marginTop: space[16],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.partnerBand,
  },
  partnerHead: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[12],
  },
  partnerTitle: {
    flex: 1,
    gap: space[8],
  },
  // 432 x 432 art at a third of its size
  partnerArt: {
    width: space[48] + space[24],
    aspectRatio: homeArtRatio.partner,
  },
  partnerSun: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: space[48],
    height: space[48],
    borderRadius: radius.pill,
    backgroundColor: g.orange,
    opacity: 0.6,
  },
  partnerArch: {
    position: 'absolute',
    left: space[8],
    bottom: 0,
    width: space[32],
    height: space[48],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    backgroundColor: g.clay,
  },
  bleed: {
    marginHorizontal: -layout.insideComponent,
    flexGrow: 0,
    flexShrink: 0,
  },
  rowContent: {
    gap: space[8],
    paddingHorizontal: layout.insideComponent,
  },
  cardRow: {
    gap: space[12],
    paddingHorizontal: layout.insideComponent,
    paddingVertical: space[4],
  },
  placeholderNote: {
    ...type.caption,
    color: c.onPartnerBand,
  },
  skeleton: {
    gap: space[16],
  },
}));
