import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { EvidenceDots } from '@/components/EvidenceDots';
import { ListRow } from '@/components/ListRow';
import { PageHeader } from '@/components/PageHeader';
import { ProductThumb } from '@/components/ProductThumb';
import { Screen } from '@/components/Screen';
import { layout, radius, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { areaLabels } from '@/data/appCopy';
import { ingredientsCopy } from '@/data/exploreCopy';
import { noteArea, notesFor, productsWithIngredient } from '@/lib/explore';

// Prototype screen 11. Shows only reviewed notes (with their care area and evidence), never a guessed role
export default function IngredientScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { g } = useTheme();
  const { name = '' } = useLocalSearchParams<{ name: string }>();
  const notes = notesFor(name);
  const found = productsWithIngredient(name);

  if (!notes.length && !found.length) {
    return (
      <Screen>
        <PageHeader title={ingredientsCopy.notFoundTitle} intro={ingredientsCopy.notFoundBody} backTo="/explore/ingredients" />
        <Button label={ingredientsCopy.title} onPress={() => router.navigate('/explore/ingredients')} />
      </Screen>
    );
  }

  return (
    <Screen>
      <PageHeader title={ingredientsCopy.title} backTo="/explore/ingredients" />
      {/* Dec 1 blend: the same paper arch as the lookup list, grown into a hero card */}
      <View style={[styles.hero, { boxShadow: g.shadowPaper }]}>
        <View style={[styles.arch, { backgroundColor: g.clay }]}>
          <Text style={styles.archLetter}>{name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.heroText}>
          <Text style={styles.heroTitle} accessibilityRole="header">
            {name}
          </Text>
          {notes[0] ? <Text style={styles.heroBody}>{notes[0].role}</Text> : null}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.eyebrow} accessibilityRole="header">
          {ingredientsCopy.commonlyUsed}
        </Text>
        {notes.length ? (
          notes.map((note) => (
            <View key={note.code + note.name} style={styles.note}>
              <View style={styles.noteHead}>
                <Text style={styles.area}>{capitalize(areaLabels[noteArea(note)])}</Text>
                <EvidenceDots evidence={note.evidence} />
              </View>
              <Text style={styles.body}>{note.role}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.muted}>{ingredientsCopy.noNote}</Text>
        )}
      </View>

      {found.length ? (
        <View style={styles.section}>
          <Text style={styles.heading} accessibilityRole="header">
            {ingredientsCopy.foundIn(found.length)}
          </Text>
          {found.map((product) => (
            <ListRow
              key={product.id}
              label={product.name}
              detail={`${product.brand} · ${product.type}`}
              leading={<ProductThumb product={product} />}
              onPress={() => router.push(`/explore/product/${product.id}`)}
            />
          ))}
        </View>
      ) : null}

      <Text style={styles.caption}>{ingredientsCopy.infoOnly}</Text>
    </Screen>
  );
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const useStyles = makeStyles((c) => StyleSheet.create({
  hero: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: space[16],
    padding: space[16],
    paddingTop: space[24],
    borderRadius: radius.medium,
    borderBottomRightRadius: space[48],
    backgroundColor: c.brand,
  },
  arch: {
    width: space[48] + space[16],
    height: space[48] + space[32],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: space[8],
    borderBottomRightRadius: space[8],
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: space[12],
  },
  archLetter: {
    ...type.heading,
    color: c.ink,
  },
  heroText: {
    flex: 1,
    gap: space[4],
    paddingBottom: space[8],
  },
  heroTitle: {
    ...type.heading,
    color: c.onBrand,
  },
  heroBody: {
    ...type.caption,
    color: c.onBrand,
  },
  section: {
    gap: space[8],
  },
  eyebrow: {
    ...type.label,
    color: c.ink,
  },
  note: {
    gap: space[4],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    borderWidth: stroke.default,
    borderColor: c.border,
    backgroundColor: c.surface,
  },
  noteHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  area: {
    ...type.caption,
    color: c.inkMuted,
  },
  heading: {
    ...type.title,
    color: c.ink,
  },
  body: {
    ...type.body,
    color: c.ink,
  },
  muted: {
    ...type.body,
    color: c.inkMuted,
  },
  caption: {
    ...type.caption,
    color: c.inkMuted,
  },
  art: {
    width: space[32] + space[8],
    height: space[48],
  },
}));
