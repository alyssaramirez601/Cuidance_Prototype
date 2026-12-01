import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { SearchBar } from '@/components/SearchBar';
import { ArtTile } from '@/components/ArtTile';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { LoadError } from '@/components/LoadError';
import { LoadingState } from '@/components/LoadingState';
import { ProductThumb } from '@/components/ProductThumb';
import { ProductTile } from '@/components/ProductTile';
import { Screen } from '@/components/Screen';
import { Sheet } from '@/components/Sheet';
import { Tabs } from '@/components/Tabs';
import { TextInput } from '@/components/TextInput';
import { Toast } from '@/components/Toast';
import { layout, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';
import { savedCopy } from '@/data/appCopy';
import { useAuth } from '@/hooks/useAuth';
import { useBoards } from '@/hooks/useBoards';
import { useSavedResults } from '@/hooks/useSavedResults';
import { useUserProducts } from '@/hooks/useUserProducts';
import { createBoard } from '@/lib/boards';
import { findProduct, pinView } from '@/lib/explore';
import { savedDateLabel, type SavedResult } from '@/lib/savedResults';
import { resultArtFor } from '@/lib/resultArt';
import { partnerFromRef } from '@/lib/shop';
import type { Reflection } from '@/lib/userProducts';

type SavedTab = 'guidance' | 'products' | 'owned' | 'boards';

export default function SavedScreen() {
  const styles = useStyles();
  const { session } = useAuth();
  const [tab, setTab] = useState<SavedTab>('guidance');
  if (!session) {
    return <LoadingState label={savedCopy.loading} />;
  }
  return (
    <Screen>
      {/* Dec 1 blend: Sephora's search bar, then the page title, like the other tabs */}
      <SearchBar />
      <View style={styles.head}>
        <Text style={styles.pageTitle} accessibilityRole="header">
          {savedCopy.title}
        </Text>
        <Text style={styles.pageIntro}>{savedCopy.intro}</Text>
      </View>
      <View style={styles.tabs}>
        <Tabs tabs={savedCopy.tabs} activeKey={tab} onChange={(key) => setTab(key as SavedTab)} />
      </View>
      {tab === 'guidance' ? <GuidanceTab userId={session.user.id} onBoards={() => setTab('boards')} /> : null}
      {tab === 'products' ? <ProductsTab userId={session.user.id} /> : null}
      {tab === 'owned' ? <OwnedTab userId={session.user.id} /> : null}
      {tab === 'boards' ? <BoardsTab userId={session.user.id} /> : null}
    </Screen>
  );
}

function GuidanceTab({ userId, onBoards }: { userId: string; onBoards: () => void }) {
  const styles = useStyles();
  const router = useRouter();
  const { state, retry } = useSavedResults(userId);

  if (state.status === 'loading') {
    return <LoadingState label={savedCopy.loading} />;
  }
  if (state.status === 'error') {
    return (
      <View style={styles.errorBox} accessibilityLiveRegion="polite">
        <Text style={styles.errorText}>{state.message}</Text>
        <Button label="Try again" style="secondary" onPress={retry} />
      </View>
    );
  }
  if (state.results.length === 0) {
    return (
      <>
        <EmptyState
          title={savedCopy.emptyTitle}
          body={savedCopy.emptyBody}
          action={{ label: savedCopy.emptyButton, onPress: () => router.push('/quiz/q1_areas') }}
        />
        <BoardsRow userId={userId} onBoards={onBoards} />
        <RecentProducts userId={userId} />
      </>
    );
  }
  return (
    <>
      <Text style={styles.intro}>{savedCopy.guidanceIntro}</Text>
      {/* A plain list, not a FlatList with scrolling turned off: on the web that blocked page scrolling
          whenever a finger started on a card (Alyssa, Dec 1). The page's own scroll view does the scrolling */}
      <View style={styles.list}>
        {state.results.map((item) => (
          <SavedResultCard key={item.id} result={item} onPress={() => router.push(`/saved/${item.id}`)} />
        ))}
      </View>
      <BoardsRow userId={userId} onBoards={onBoards} />
      <RecentProducts userId={userId} />
    </>
  );
}

// Dec 1 blend (Sephora's "Lists"): a row of boards with New board first, under the saved guidance
function BoardsRow({ userId, onBoards }: { userId: string; onBoards: () => void }) {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const { state } = useBoards(userId);
  if (state.status !== 'ready') return null;
  return (
    <View style={styles.rowBlock}>
      <View style={styles.rowHead}>
        <Text style={styles.rowTitle} accessibilityRole="header">
          {savedCopy.boardsRowTitle}
        </Text>
        <Pressable onPress={onBoards} accessibilityRole="link" accessibilityLabel={savedCopy.seeAllBoards} style={styles.rowLink}>
          <Text style={styles.rowLinkText}>{savedCopy.seeAll}</Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rowScroll} contentContainerStyle={styles.rowContent}>
        <Pressable onPress={onBoards} accessibilityRole="button" accessibilityLabel={savedCopy.newBoard} style={styles.boardMini}>
          <View style={[styles.boardMiniCover, styles.newBoardCover]}>
            <Icon name="plus" size={sizes.icon.large} color={c.accent} />
          </View>
          <Text style={styles.cardTitle}>{savedCopy.newBoard}</Text>
        </Pressable>
        {state.boards.map((board, i) => (
          <Pressable
            key={board.id}
            onPress={() => router.push({ pathname: '/saved/board/[id]', params: { id: board.id } })}
            accessibilityRole="button"
            accessibilityLabel={`${board.name}, ${savedCopy.pinCount(board.pins.length)}`}
            style={styles.boardMini}
          >
            <View style={[styles.boardMiniCover, { backgroundColor: [c.surfaceWarm, c.successSurface, c.selectedSurface][i % 3] }]}>
              <Icon name="saved" size={sizes.icon.large} color={c.ink} />
            </View>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {board.name}
            </Text>
            <Text style={styles.cardMeta}>{savedCopy.pinCount(board.pins.length)}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

// Recently saved products, newest first, as the same tiles Explore uses
function RecentProducts({ userId }: { userId: string }) {
  const styles = useStyles();
  const router = useRouter();
  const { state } = useUserProducts(userId);
  if (state.status !== 'ready') return null;
  const products = state.items
    .filter((i) => i.saved)
    .map((i) => findProduct(i.productId))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 8);
  if (products.length === 0) return null;
  return (
    <View style={styles.rowBlock}>
      <Text style={styles.rowTitle} accessibilityRole="header">
        {savedCopy.recentProductsTitle}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rowScroll} contentContainerStyle={styles.rowContent}>
        {products.map((product) => (
          <ProductTile key={product.id} product={product} width={space[48] * 3} onPress={() => router.push(`/explore/product/${product.id}`)} />
        ))}
      </ScrollView>
    </View>
  );
}

// Prototype screen 16: products saved from a product page, newest first
function ProductsTab({ userId }: { userId: string }) {
  const styles = useStyles();
  const router = useRouter();
  const { state, retry } = useUserProducts(userId);
  if (state.status === 'loading') return <LoadingState label={savedCopy.productsLoading} />;
  if (state.status === 'error') return <LoadError message={state.message} onRetry={retry} />;
  const saved = state.items.filter((i) => i.saved).map((i) => ({ item: i, product: findProduct(i.productId), partner: partnerFromRef(i.productId) }));
  const intro = <Text style={styles.intro}>{savedCopy.productsIntro}</Text>;
  if (saved.length === 0) {
    return (
      <>
        {intro}
        <EmptyState title={savedCopy.productsEmptyTitle} body={savedCopy.productsEmptyBody} />
      </>
    );
  }
  // Dec 1 audit: the same product card as Explore, so a product looks the same wherever it's saved.
  // Partner products keep their labeled row, since they aren't in the product library
  const library = saved.filter((entry) => !entry.partner && entry.product);
  const partners = saved.filter((entry) => entry.partner);
  return (
    <>
      {intro}
      {library.length ? (
        <View style={styles.productGrid}>
          {library.map(({ item, product }) =>
            product ? (
              <View key={product.id} style={styles.productCell}>
                <ProductTile
                  product={product}
                  info={item.owned ? savedCopy.ownedTag : undefined}
                  onPress={() => router.push(`/explore/product/${product.id}`)}
                />
              </View>
            ) : null,
          )}
        </View>
      ) : null}
      {partners.length ? (
        <View style={styles.list}>
          {partners.map(({ item, partner }) =>
            partner ? (
              <ListRow
                key={item.productId}
                label={partner.name}
                detail={`${partner.brand} · ${savedCopy.partnerTag}`}
                leading={<ArtTile art={partner.image} />}
                onPress={() => router.push({ pathname: '/shop/product/[id]', params: { id: partner.id } })}
              />
            ) : null,
          )}
        </View>
      ) : null}
    </>
  );
}

// Prototype screen 17: products they own, each with "How is it working for you?"
function OwnedTab({ userId }: { userId: string }) {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const { state, retry, update, actionError } = useUserProducts(userId);
  const [open, setOpen] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  const addButton = (
    <>
      <Text style={styles.intro}>{savedCopy.ownedIntro}</Text>
      <Button label={savedCopy.addOwned} style="secondary" onPress={() => router.navigate('/explore')} />
    </>
  );
  if (state.status === 'loading') return <LoadingState label={savedCopy.productsLoading} />;
  if (state.status === 'error') return <LoadError message={state.message} onRetry={retry} />;
  const owned = state.items.filter((i) => i.owned);
  if (owned.length === 0) {
    return (
      <>
        {addButton}
        <EmptyState title={savedCopy.ownedEmptyTitle} body={savedCopy.ownedEmptyBody} />
      </>
    );
  }

  async function reflect(productId: string, reflection: Reflection) {
    setToast('');
    if (await update(productId, { reflection })) setToast(savedCopy.reflectionSaved);
  }

  return (
    <>
      {addButton}
      <Text style={styles.intro}>{savedCopy.ownedCount(owned.length)}</Text>
      {toast ? <Toast type="success" message={toast} /> : null}
      {actionError ? <Toast type="error" message={actionError} /> : null}
      <View style={styles.list}>
        {owned.map((item) => {
          const product = findProduct(item.productId);
          if (!product) return null;
          const isOpen = open === product.id;
          return (
            <View key={product.id} style={styles.ownedCard}>
              <Pressable
                onPress={() => router.push(`/explore/product/${product.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`${savedCopy.viewProduct}: ${product.name}`}
                style={styles.ownedHead}
              >
                <ProductThumb product={product} />
                <View style={styles.cardText}>
                  <Text style={styles.cardMeta}>{product.brand}</Text>
                  <Text style={styles.cardTitle}>{product.name}</Text>
                </View>
                <Icon name="arrow" size={sizes.icon.medium} color={c.accent} />
              </Pressable>
              <Pressable
                onPress={() => setOpen(isOpen ? null : product.id)}
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
                accessibilityLabel={item.reflection ? savedCopy.reflections[item.reflection] : savedCopy.addReflection}
                style={styles.reflectToggle}
              >
                <Text style={item.reflection ? styles.cardMeta : styles.reflectLink}>
                  {item.reflection ? savedCopy.reflections[item.reflection] : savedCopy.addReflection}
                </Text>
              </Pressable>
              {isOpen ? (
                <View style={styles.reflectBox}>
                  <Text style={styles.cardTitle}>{savedCopy.reflectionQuestion}</Text>
                  <View style={styles.chips}>
                    {(Object.keys(savedCopy.reflections) as Reflection[]).map((key) => (
                      <Chip
                        key={key}
                        label={savedCopy.reflections[key]}
                        state={item.reflection === key ? 'selected' : 'default'}
                        onPress={() => reflect(product.id, key)}
                      />
                    ))}
                  </View>
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
    </>
  );
}

// Pinterest-style boards (Nov 17), in place of Routines: a two-column grid of covers made from each board's newest pins
function BoardsTab({ userId }: { userId: string }) {
  const styles = useStyles();
  const router = useRouter();
  const { state, retry, reload } = useBoards(userId);
  const saved = useSavedResults(userId);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function create() {
    setBusy(true);
    setError('');
    const made = await createBoard(userId, name);
    setBusy(false);
    if (!made.ok) {
      setError(made.message);
      return;
    }
    setCreating(false);
    setName('');
    setTouched(false);
    reload();
    router.push({ pathname: '/saved/board/[id]', params: { id: made.id } });
  }

  if (state.status === 'loading') return <LoadingState label={savedCopy.boardsLoading} />;
  if (state.status === 'error') return <LoadError message={state.message} onRetry={retry} />;
  const resultNames = saved.state.status === 'ready' ? Object.fromEntries(saved.state.results.map((r) => [r.id, r.name])) : {};

  return (
    <>
      <Text style={styles.intro}>{savedCopy.boardsIntro}</Text>
      <Button label={savedCopy.createBoard} style="secondary" onPress={() => setCreating(true)} />
      {state.boards.length === 0 ? (
        <EmptyState title={savedCopy.boardsEmptyTitle} body={savedCopy.boardsEmptyBody} />
      ) : (
        <View style={styles.boardGrid}>
          {state.boards.map((board) => {
            const covers = board.pins
              .map((pin) => pinView(pin.kind, pin.ref, resultNames[pin.ref]))
              .filter((v): v is NonNullable<typeof v> => Boolean(v))
              .slice(0, 4);
            return (
              <Pressable
                key={board.id}
                onPress={() => router.push({ pathname: '/saved/board/[id]', params: { id: board.id } })}
                accessibilityRole="button"
                accessibilityLabel={`${board.name}, ${savedCopy.pinCount(board.pins.length)}`}
                style={styles.boardCard}
              >
                <View style={styles.cover}>
                  {[0, 1, 2, 3].map((n) => (
                    <View key={n} style={styles.coverCell}>
                      {covers[n] ? (
                        <Image source={covers[n].image} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
                      ) : null}
                    </View>
                  ))}
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {board.name}
                </Text>
                <Text style={styles.cardMeta}>{savedCopy.pinCount(board.pins.length)}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
      <Sheet visible={creating} title={savedCopy.newBoard} onClose={() => setCreating(false)}>
        <View style={styles.sheetBody}>
          <TextInput
            label={savedCopy.boardName}
            helper={savedCopy.boardNameHelper}
            value={name}
            onChangeText={setName}
            onBlur={() => setTouched(true)}
            error={touched && !name.trim() ? savedCopy.boardNameError : error || undefined}
            maxLength={60}
          />
          <Button label={savedCopy.create} state={name.trim() ? undefined : 'disabled'} loading={busy} onPress={create} />
        </View>
      </Sheet>
    </>
  );
}

function SavedResultCard({ result, onPress }: { result: SavedResult; onPress: () => void }) {
  const styles = useStyles();
  const c = useColors();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Open saved result: ${result.name}`}>
      {({ pressed }) => (
        <View style={[styles.card, pressed && styles.cardPressed]}>
          <Image source={resultArtFor(result.name)} style={styles.resultArt} contentFit="cover" accessible={false} />
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>{result.name}</Text>
            <Text style={styles.cardMeta}>{savedCopy.resultLine(savedDateLabel(result.savedAt))}</Text>
            <View style={styles.savedTag}>
              <Text style={styles.savedTagText}>{savedCopy.savedTag}</Text>
            </View>
          </View>
          <Icon name="arrow" size={sizes.icon.medium} color={c.accent} />
        </View>
      )}
    </Pressable>
  );
}

function EmptyState({ title, body, action }: { title: string; body: string; action?: { label: string; onPress: () => void } }) {
  const styles = useStyles();
  const c = useColors();
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Icon name="saved" size={sizes.icon.large} color={c.ink} />
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
      {action ? <Button label={action.label} onPress={action.onPress} /> : null}
    </View>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  head: {
    gap: space[4],
  },
  pageTitle: {
    ...type.display,
    color: c.brand,
  },
  pageIntro: {
    ...type.body,
    color: c.inkMuted,
  },
  tabs: {
    marginHorizontal: -layout.screenEdge,
    paddingHorizontal: space[8],
  },
  intro: {
    ...type.caption,
    color: c.ink,
  },
  resultArt: {
    width: space[48] + space[24],
    height: space[48] + space[24],
    borderRadius: radius.small,
  },
  rowBlock: {
    gap: space[12],
    paddingTop: space[16],
  },
  rowHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTitle: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  rowLink: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  rowLinkText: {
    ...type.label,
    color: c.accent,
  },
  rowScroll: {
    marginHorizontal: -layout.screenEdge,
  },
  rowContent: {
    gap: space[12],
    paddingHorizontal: layout.screenEdge,
    paddingBottom: space[8],
  },
  boardMini: {
    width: space[48] * 2 + space[24],
    gap: space[4],
  },
  boardMiniCover: {
    aspectRatio: 1,
    borderRadius: radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space[4],
  },
  newBoardCover: {
    borderWidth: stroke.strong,
    borderStyle: 'dashed',
    borderColor: c.accent,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -space[8],
    rowGap: space[16],
  },
  productCell: {
    width: '50%',
    paddingHorizontal: space[8],
  },
  list: {
    gap: space[12],
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[16],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surface,
    boxShadow: g.shadowLift,
  },
  cardPressed: {
    backgroundColor: c.background,
  },
  tile: {
    width: space[48],
    height: space[48],
    borderRadius: radius.small,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.successSurface,
  },
  cardText: {
    flex: 1,
    gap: space[4],
  },
  cardTitle: {
    ...type.label,
    color: c.ink,
  },
  cardMeta: {
    ...type.caption,
    color: c.inkMuted,
  },
  savedTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: space[8],
    paddingVertical: space[4],
    borderRadius: radius.pill,
    backgroundColor: c.successSurface,
  },
  savedTagText: {
    ...type.caption,
    color: c.success,
  },
  boardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: space[16],
  },
  boardCard: {
    width: '48%',
    gap: space[4],
  },
  // Four newest pins in a square collage, like a Pinterest board cover
  cover: {
    aspectRatio: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: stroke.strong,
    borderRadius: radius.medium,
    overflow: 'hidden',
    marginBottom: space[4],
    backgroundColor: c.surface,
  },
  coverCell: {
    width: '49%',
    height: '49%',
    backgroundColor: c.surfaceWarm,
    overflow: 'hidden',
  },
  sheetBody: {
    gap: space[12],
  },
  ownedCard: {
    gap: space[8],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surface,
    boxShadow: g.shadowLift,
  },
  ownedHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
  },
  reflectToggle: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  reflectLink: {
    ...type.label,
    color: c.accent,
  },
  reflectBox: {
    gap: space[8],
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[8],
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[12],
    paddingVertical: space[48],
  },
  emptyIcon: {
    width: space[48] + space[8],
    height: space[48] + space[8],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.surfaceWarm,
  },
  emptyTitle: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  emptyBody: {
    ...type.body,
    color: c.inkMuted,
    textAlign: 'center',
  },
  errorBox: {
    gap: space[12],
    padding: space[16],
    borderRadius: radius.medium,
    backgroundColor: c.errorSurface,
  },
  errorText: {
    ...type.body,
    color: c.error,
  },
}));
