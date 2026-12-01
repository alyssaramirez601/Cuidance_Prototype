import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { LoadError } from '@/components/LoadError';
import { LoadingState } from '@/components/LoadingState';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { layout, letterSpacing, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { productCopy, scanCopy } from '@/data/exploreCopy';
import { lookupBarcode, type BarcodeLookup } from '@/lib/barcode';
import { searchStoreLinks } from '@/lib/explore';

// What a scanned or typed barcode turned up. A Cuidance product opens its own page instead
export default function BarcodeScreen() {
  const styles = useStyles();
  const router = useRouter();
  const c = useColors();
  const { g } = useTheme();
  const { code = '' } = useLocalSearchParams<{ code: string }>();
  const [result, setResult] = useState<BarcodeLookup | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    lookupBarcode(code).then((next) => {
      if (!active) return;
      if (next.status === 'cuidance') {
        router.replace(`/explore/product/${next.product.id}`);
        return;
      }
      setResult(next);
    });
    return () => {
      active = false;
    };
  }, [code, attempt, router]);

  if (!result) return <LoadingState label={scanCopy.looking} />;

  if (result.status === 'error') {
    return (
      <Screen>
        <PageHeader title={scanCopy.title} backTo="/explore/scan" />
        <LoadError
          message={result.message}
          onRetry={() => {
            setResult(null);
            setAttempt((n) => n + 1);
          }}
        />
      </Screen>
    );
  }

  if (result.status !== 'open') {
    return (
      <Screen>
        <PageHeader title={scanCopy.notFoundTitle} backTo="/explore/scan" />
        <Image source={scanCopy.notFoundArt} style={styles.art} contentFit="contain" accessible={false} accessibilityLabel="" />
        <Text style={styles.body}>
          {scanCopy.notFoundBody} {scanCopy.notFoundAddBody}
        </Text>
        <Text style={styles.code}>{scanCopy.barcodeNote(code)}</Text>
        <Button
          label={scanCopy.addManually}
          onPress={() => router.push({ pathname: '/explore/add-product', params: { code } })}
        />
        <Button label={scanCopy.searchInstead} style="secondary" onPress={() => router.navigate('/explore')} />
        <Button label={scanCopy.scanAgain} style="ghost" onPress={() => router.replace('/explore/scan')} />
      </Screen>
    );
  }

  const product = result.product;
  return (
    <Screen>
      <PageHeader title={scanCopy.resultTitle} backTo="/explore/scan" />
      {/* Dec 1 blend: a "found it" card with the scanned name, like Ulta's scan result */}
      <View style={[styles.found, { boxShadow: g.shadowPaper }]}>
        <View style={styles.foundIcon}>
          <Icon name="check" size={sizes.icon.large} color={c.success} />
        </View>
        <View style={styles.foundText}>
          <Text style={styles.foundEyebrow}>{scanCopy.foundEyebrow}</Text>
          <Text style={styles.foundTitle} accessibilityRole="header">
            {product.name}
          </Text>
          {product.brand ? <Text style={styles.caption}>{product.brand}</Text> : null}
        </View>
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>{scanCopy.openTitle}</Text>
        <Text style={styles.body}>{scanCopy.openBody}</Text>
      </View>

      {product.quantity ? (
        <View style={styles.fact}>
          <Text style={styles.caption}>{scanCopy.sizeLabel}</Text>
          <Text style={styles.factValue}>{product.quantity}</Text>
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          {scanCopy.ingredientsTitle}
        </Text>
        {product.ingredients.length ? (
          // Each ingredient opens its lookup page, so the list is something to explore, not just read
          <View style={styles.chips}>
            {product.ingredients.map((name) => (
              <Chip key={name} label={name} onPress={() => router.push({ pathname: '/explore/ingredient/[name]', params: { name } })} />
            ))}
          </View>
        ) : (
          <Text style={styles.body}>{scanCopy.noIngredients}</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          {productCopy.whereTitle}
        </Text>
        {searchStoreLinks(`${product.brand} ${product.name}`).map((link) => (
          <ListRow key={link.store} label={productCopy.searchAt(link.store)} onPress={() => Linking.openURL(link.url)} />
        ))}
        <Text style={styles.caption}>{productCopy.whereNote}</Text>
      </View>

      <Pressable
        onPress={() => Linking.openURL(scanCopy.openCreditUrl)}
        accessibilityRole="link"
        accessibilityLabel={scanCopy.openCredit}
        style={styles.credit}
      >
        <Text style={styles.link}>{scanCopy.openCredit}</Text>
      </Pressable>
      <Text style={styles.caption}>{productCopy.infoOnly}</Text>
      <Button label={scanCopy.scanAgain} style="secondary" onPress={() => router.replace('/explore/scan')} />
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  found: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[16],
    padding: space[16],
    borderRadius: radius.medium,
    borderBottomRightRadius: space[48],
    backgroundColor: c.successSurface,
  },
  foundIcon: {
    width: space[48],
    height: space[48],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.surface,
  },
  foundText: {
    flex: 1,
    gap: space[4],
  },
  foundEyebrow: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.success,
  },
  foundTitle: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[8],
  },
  code: {
    ...type.caption,
    color: c.inkMuted,
  },
  art: {
    alignSelf: 'center',
    width: '70%',
    aspectRatio: 1,
  },
  notice: {
    gap: space[4],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.infoSurface,
  },
  noticeTitle: {
    ...type.label,
    color: c.info,
  },
  fact: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: space[8],
    borderTopWidth: stroke.default,
    borderTopColor: c.border,
  },
  factValue: {
    ...type.label,
    color: c.ink,
  },
  section: {
    gap: space[8],
  },
  sectionTitle: {
    ...type.title,
    color: c.ink,
  },
  body: {
    ...type.body,
    color: c.ink,
  },
  caption: {
    ...type.caption,
    color: c.inkMuted,
  },
  credit: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  link: {
    ...type.label,
    color: c.accent,
  },
}));
