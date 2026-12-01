import { Image } from 'expo-image';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { SMALL_SHAPE_MAX_SCALE, Text } from '@/components/Text';

import { Icon } from '@/components/Icon';
import { letterSpacing, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';
import { usePressBounce } from '@/hooks/useMotion';
import type { Product } from '@/data/products';
import { productImage } from '@/lib/explore';

type ProductTileProps = {
  product: Product;
  onPress: () => void;
  fits?: boolean;
  // The small line over the brand, like "Has shades" or "1.7 oz"
  info?: string;
  // Fixed width for swipeable rows; leave out in grids
  width?: number;
};

const WINDOWS = ['waveBlue', 'clay', 'green', 'olive'] as const;

// Product card for grids and rows (Dec 1 blend: Sephora's product rows, Ulta's grid). A colored block
// behind the art, a "May fit you" tag when the product is in a care area the person picked, the brand
// and the name. No prices: Cuidance doesn't sell
export function ProductTile({ product, onPress, fits = false, info, width }: ProductTileProps) {
  const styles = useStyles();
  const c = useColors();
  const { bounceStyle, onPressIn, onPressOut } = usePressBounce(0.96);
  const image = productImage(product);
  const tint = WINDOWS[product.id.length % WINDOWS.length];
  return (
    <Animated.View style={[bounceStyle, width ? { width } : styles.flex]}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        accessibilityRole="button"
        accessibilityLabel={`${product.brand} ${product.name}${fits ? ', may fit you' : ''}`}
        style={styles.card}
      >
        <View style={[styles.art, styles[tint]]}>
          <Image
            source={image.source}
            style={image.kind === 'scene' ? StyleSheet.absoluteFill : styles.arch}
            contentFit={image.kind === 'scene' ? 'cover' : 'contain'}
            accessible={false} accessibilityLabel=""
          />
        </View>
        <View style={styles.text}>
          {info ? <Text style={styles.info}>{info}</Text> : null}
          {fits ? (
            <View style={styles.fit}>
              <Icon name="check" size={sizes.icon.small} color={c.onBrand} />
              <Text style={styles.fitText} maxFontSizeMultiplier={SMALL_SHAPE_MAX_SCALE}>May fit you</Text>
            </View>
          ) : null}
          <Text style={styles.brand} numberOfLines={1}>
            {product.brand}
          </Text>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  flex: {
    flex: 1,
  },
  card: {
    borderRadius: radius.medium,
    backgroundColor: c.surface,
    overflow: 'hidden',
    boxShadow: g.shadowLift,
  },
  art: {
    aspectRatio: 1 / 0.86,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  waveBlue: { backgroundColor: g.waveBlue },
  clay: { backgroundColor: g.clay },
  green: { backgroundColor: g.green },
  olive: { backgroundColor: g.olive },
  arch: {
    width: '72%',
    height: '86%',
  },
  text: {
    gap: space[4],
    padding: space[12],
  },
  info: {
    ...type.caption,
    color: c.inkMuted,
  },
  fit: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[4],
    paddingHorizontal: space[8],
    paddingVertical: space[4],
    borderRadius: radius.small,
    backgroundColor: c.brand,
  },
  fitText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.onBrand,
  },
  brand: {
    ...type.caption,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: letterSpacing.eyebrow,
    color: c.inkMuted,
  },
  name: {
    ...type.label,
    color: c.ink,
  },
}));
