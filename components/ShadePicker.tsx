import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { layout, radius, skinDepth, space, stroke, type } from '@/constants/tokens';
import { makeStyles } from '@/hooks/useTheme';
import { productCopy } from '@/data/exploreCopy';
import type { ShadeList } from '@/data/shades';

// Shade swatches for complexion products (Dec 1 blend: Ulta's and Sephora's shade rows). Tapping a swatch
// shows its name and undertone. Nothing here picks a shade for anyone, and the colors are approximate
export function ShadePicker({ list }: { list: ShadeList }) {
  const styles = useStyles();
  const [picked, setPicked] = useState<{ name: string; undertone: string } | null>(null);
  const total = list.families.reduce((n, f) => n + f.shades.length, 0);
  return (
    <View style={styles.wrap}>
      <View style={styles.head}>
        <Text style={styles.title} accessibilityRole="header">
          {productCopy.shadesTitle}
        </Text>
        <Text style={styles.count}>{productCopy.shadeCount(total)}</Text>
      </View>
      <Text style={styles.picked} accessibilityLiveRegion="polite">
        {picked ? `${picked.name} · ${picked.undertone}` : productCopy.shadeTap}
      </Text>
      {list.families.map((family) => (
        <View key={family.family} style={styles.family}>
          <Text style={styles.familyLabel}>{family.family}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.row}>
            {family.shades.map((shade) => {
              const on = picked?.name === shade.name;
              return (
                <Pressable
                  key={shade.name}
                  onPress={() => setPicked(shade)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  accessibilityLabel={`${shade.name}, ${shade.undertone}`}
                  style={styles.shade}
                >
                  <View style={[styles.ring, on && styles.ringOn]}>
                    <View style={[styles.dot, { backgroundColor: skinDepth[Math.min(Math.max(shade.depth, 1), 10) - 1] }]} />
                  </View>
                  <Text style={styles.shadeName} numberOfLines={2}>
                    {shade.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ))}
      <Text style={styles.note}>{productCopy.shadeSwatchNote}</Text>
      <Pressable onPress={() => Linking.openURL(list.source)} accessibilityRole="link" accessibilityLabel={productCopy.shadeSource} style={styles.link}>
        <Text style={styles.linkText}>{productCopy.shadeSource}</Text>
      </Pressable>
    </View>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  wrap: {
    gap: space[8],
  },
  head: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  title: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  count: {
    ...type.caption,
    color: c.inkMuted,
  },
  picked: {
    ...type.label,
    color: c.ink,
  },
  family: {
    gap: space[8],
    paddingTop: space[4],
  },
  familyLabel: {
    ...type.caption,
    color: c.inkMuted,
  },
  bleed: {
    marginHorizontal: -layout.screenEdge,
  },
  row: {
    gap: space[8],
    paddingHorizontal: layout.screenEdge,
  },
  shade: {
    width: space[48] + space[16],
    alignItems: 'center',
    gap: space[4],
  },
  ring: {
    padding: space[4] - stroke.strong,
    borderRadius: radius.pill,
    borderWidth: stroke.strong,
    borderColor: 'transparent',
  },
  ringOn: {
    borderColor: c.selected,
  },
  dot: {
    width: space[32] + space[8],
    height: space[32] + space[8],
    borderRadius: radius.pill,
    borderWidth: stroke.default,
    borderColor: c.borderStrong,
  },
  shadeName: {
    ...type.caption,
    color: c.ink,
    textAlign: 'center',
  },
  note: {
    ...type.caption,
    color: c.inkMuted,
  },
  link: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  linkText: {
    ...type.label,
    color: c.accent,
  },
}));
