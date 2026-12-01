import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { DisclosureLabel } from '@/components/DisclosureLabel';
import { PageHeader } from '@/components/PageHeader';
import { PartnerTile } from '@/components/PartnerTile';
import { Screen } from '@/components/Screen';
import { radius, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { shopCopy } from '@/data/partnerContent';
import { collectionProducts, findCollection } from '@/lib/shop';

// A partner collection: the partner products a brand grouped together
export default function PartnerCollectionScreen() {
  const styles = useStyles();
  const { g } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const collection = findCollection(id);

  if (!collection) {
    return (
      <Screen>
        <PageHeader title={shopCopy.collectionNotFoundTitle} intro={shopCopy.notFoundBody} backTo="/shop" />
        <Button label={shopCopy.backToShop} onPress={() => router.navigate('/shop')} />
      </Screen>
    );
  }

  const items = collectionProducts(collection);
  // Two across, like the product grids on Ulta and Sephora
  const rows = items.reduce<(typeof items)[]>((all, item, i) => {
    if (i % 2 === 0) all.push([item]);
    else all[all.length - 1].push(item);
    return all;
  }, []);

  return (
    <Screen>
      <PageHeader title={shopCopy.collectionPageTitle} backTo="/shop" />
      {/* Dec 1 blend: a partner-color hero with the first products peeking in, labeled Partner */}
      <View style={[styles.hero, { boxShadow: g.shadowPaper }]}>
        <View style={styles.heroText}>
          <DisclosureLabel type="partner" />
          <Text style={styles.heroTitle} accessibilityRole="header">
            {collection.name}
          </Text>
          <Text style={styles.heroBody}>{shopCopy.collectionCount(items.length, collection.detail)}</Text>
        </View>
        <View style={styles.heroArt}>
          {items.slice(0, 2).map((product, i) => (
            <Image key={product.id} source={product.image} style={[styles.heroImage, i === 1 && styles.heroImageBack]} contentFit="cover" accessible={false} accessibilityLabel="" />
          ))}
        </View>
      </View>
      {rows.map((row) => (
        <View key={row[0].id} style={styles.row}>
          {row.map((product) => (
            <View key={product.id} style={styles.cell}>
              <PartnerTile
                layout="grid"
                title={product.name}
                detail={product.brand}
                image={product.image}
                onPress={() => router.push({ pathname: '/shop/product/[id]', params: { id: product.id } })}
              />
            </View>
          ))}
          {row.length === 1 ? <View style={styles.cell} /> : null}
        </View>
      ))}
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  hero: {
    flexDirection: 'row',
    minHeight: space[48] * 3 + space[24],
    borderRadius: radius.medium,
    borderBottomRightRadius: space[48],
    overflow: 'hidden',
    backgroundColor: c.partnerSurface,
  },
  heroText: {
    flex: 3,
    gap: space[8],
    padding: space[16],
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  heroTitle: {
    ...type.heading,
    color: c.ink,
  },
  heroBody: {
    ...type.caption,
    color: c.ink,
  },
  heroArt: {
    flex: 2,
    justifyContent: 'center',
  },
  heroImage: {
    position: 'absolute',
    right: space[12],
    top: space[16],
    width: space[48] + space[24],
    height: space[48] + space[24],
    borderRadius: radius.medium,
  },
  heroImageBack: {
    right: space[32],
    top: space[48] + space[32],
  },
  row: {
    flexDirection: 'row',
    gap: space[12],
  },
  cell: {
    flex: 1,
  },
}));
