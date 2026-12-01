import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Chip } from '@/components/Chip';
import { ListRow } from '@/components/ListRow';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { TextInput } from '@/components/TextInput';
import { layout, radius, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { exploreCopy, ingredientsCopy } from '@/data/exploreCopy';
import { ingredientNotes } from '@/data/ingredientNotes';
import { allIngredientNames, searchIngredients } from '@/lib/explore';

const heroArt = {
  light: require('@/assets/explore/tile-skin-light.png'),
  dark: require('@/assets/explore/tile-skin-dark.png'),
};

// Prototype screen 10, restyled to the Dec 1 blend mockup: a hero card, A to Z letter chips and
// paper-arch markers in place of the small art tiles
export default function IngredientsScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { g, scheme } = useTheme();
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState<string | null>(null);
  const allNames = allIngredientNames();
  const letters = [...new Set(allNames.map((name) => name.charAt(0).toUpperCase()).filter((ch) => /[A-Z]/.test(ch)))].sort();
  const open = (name: string) => router.push({ pathname: '/explore/ingredient/[name]', params: { name } });
  const tints = [g.clay, g.green, g.waveBlue, g.olive];

  const marker = (name: string, i: number) => (
    <View style={[styles.arch, { backgroundColor: tints[i % tints.length] }]}>
      <Text style={styles.archLetter}>{name.charAt(0).toUpperCase()}</Text>
    </View>
  );

  const searching = query.trim().length > 0;
  const byLetter = letter ? allNames.filter((name) => name.toUpperCase().startsWith(letter)) : [];

  return (
    <Screen>
      <PageHeader title={ingredientsCopy.title} backTo="/explore" />
      <View style={[styles.hero, { boxShadow: g.shadowPaper }]}>
        <View style={styles.heroText}>
          <Text style={styles.heroTitle} accessibilityRole="header">
            {ingredientsCopy.heading}
          </Text>
          <Text style={styles.heroBody}>{ingredientsCopy.intro}</Text>
        </View>
        <Image source={heroArt[scheme]} style={styles.heroArt} contentFit="contain" contentPosition="right bottom" accessible={false} accessibilityLabel="" />
      </View>
      <TextInput label={ingredientsCopy.inputLabel} placeholder={ingredientsCopy.inputPlaceholder} value={query} onChangeText={setQuery} autoCorrect={false} returnKeyType="search" />

      {searching ? null : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.letters}>
          <Chip label={ingredientsCopy.allLetters} state={letter === null ? 'selected' : 'default'} onPress={() => setLetter(null)} />
          {letters.map((ch) => (
            <Chip key={ch} label={ch} state={letter === ch ? 'selected' : 'default'} onPress={() => setLetter(ch)} />
          ))}
        </ScrollView>
      )}

      {searching ? (
        <View style={styles.list}>
          {searchIngredients(query).length === 0 ? <Text style={styles.body}>{exploreCopy.noResults}</Text> : null}
          {searchIngredients(query)
            .slice(0, 30)
            .map((name, i) => (
              <ListRow key={name} label={name} leading={marker(name, i)} onPress={() => open(name)} />
            ))}
        </View>
      ) : letter ? (
        <View style={styles.list}>
          {byLetter.map((name, i) => (
            <ListRow key={name} label={name} leading={marker(name, i)} onPress={() => open(name)} />
          ))}
        </View>
      ) : (
        <View style={styles.list}>
          <Text style={styles.heading} accessibilityRole="header">
            {ingredientsCopy.withNotes}
          </Text>
          {ingredientNotes.map((note, i) => (
            <ListRow key={note.name} label={note.name} detail={note.role} leading={marker(note.name, i)} onPress={() => open(note.name)} />
          ))}
        </View>
      )}

      <Text style={styles.caption}>{ingredientsCopy.disclaimer}</Text>
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  hero: {
    flexDirection: 'row',
    minHeight: space[48] * 3,
    borderRadius: radius.medium,
    borderBottomRightRadius: space[48],
    overflow: 'hidden',
    backgroundColor: c.brand,
  },
  heroText: {
    flex: 3,
    gap: space[8],
    padding: space[16],
    justifyContent: 'center',
  },
  heroTitle: {
    ...type.heading,
    color: c.onBrand,
  },
  heroBody: {
    ...type.caption,
    color: c.onBrand,
  },
  heroArt: {
    flex: 2,
  },
  bleed: {
    marginHorizontal: -layout.screenEdge,
  },
  letters: {
    gap: space[8],
    paddingHorizontal: layout.screenEdge,
  },
  arch: {
    width: space[32] + space[8],
    height: space[48],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: space[4],
    borderBottomRightRadius: space[4],
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: space[8],
  },
  archLetter: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  list: {
    gap: space[8],
  },
  heading: {
    ...type.title,
    color: c.ink,
  },
  body: {
    ...type.body,
    color: c.inkMuted,
  },
  caption: {
    ...type.caption,
    color: c.inkMuted,
  },
}));
