import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { ArtTile } from '@/components/ArtTile';
import { Chip } from '@/components/Chip';
import { ListRow } from '@/components/ListRow';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { TextInput } from '@/components/TextInput';
import { layout, letterSpacing, radius, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { areaLabels } from '@/data/appCopy';
import { articles, type ArticleKind } from '@/data/education';
import { educationCopy, exploreCopy } from '@/data/exploreCopy';
import { articleArt, searchArticles } from '@/lib/explore';

const KIND_FOR_CHIP: Record<string, ArticleKind | null> = { All: null, Articles: 'Educational article', 'How-to guides': 'How-to guide', Explainers: 'Explainer' };

// Prototype screens 12 and 12B in one: search, a type filter, and the article list
export default function EducationScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { g } = useTheme();
  const [query, setQuery] = useState('');
  const [chip, setChip] = useState('All');
  const kind = KIND_FOR_CHIP[chip];
  const base = query.trim() ? searchArticles(query) : articles;
  const list = base.filter((a) => !kind || a.kind === kind);

  return (
    <Screen>
      <PageHeader title={educationCopy.title} backTo="/explore" />
      <TextInput label={educationCopy.intro} placeholder={educationCopy.searchPlaceholder} value={query} onChangeText={setQuery} returnKeyType="search" />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.chipRow}>
        {educationCopy.kinds.map((k) => (
          <Chip key={k} label={k} state={chip === k ? 'selected' : 'default'} onPress={() => setChip(k)} />
        ))}
      </ScrollView>

      {/* Dec 1 blend: the first article in the list gets a large featured card, the rest stay rows */}
      {list[0] ? (
        <Pressable
          onPress={() => router.push(`/explore/article/${list[0].id}`)}
          accessibilityRole="button"
          accessibilityLabel={`${educationCopy.featured}: ${list[0].title}`}
          style={[styles.featured, { boxShadow: g.shadowPaper }]}
        >
          <Image source={articleArt(list[0].id)} style={styles.featuredArt} contentFit="cover" accessible={false} accessibilityLabel="" />
          <View style={styles.featuredText}>
            <Text style={styles.featuredEyebrow}>{educationCopy.featured}</Text>
            <Text style={styles.featuredTitle}>{list[0].title}</Text>
            <Text style={styles.featuredMeta}>
              {`${list[0].kind} · ${educationCopy.readTime(list[0].minutes)}`}
            </Text>
          </View>
        </Pressable>
      ) : null}

      <View style={styles.list}>
        {list.length === 0 ? <Text style={styles.body}>{exploreCopy.noResults}</Text> : null}
        {list.slice(1).map((article) => (
          <ListRow
            key={article.id}
            label={article.title}
            detail={`${capitalize(areaLabels[article.area])} · ${article.kind} · ${educationCopy.readTime(article.minutes)}`}
            leading={<ArtTile art={articleArt(article.id)} />}
            onPress={() => router.push(`/explore/article/${article.id}`)}
          />
        ))}
      </View>
    </Screen>
  );
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const useStyles = makeStyles((c) => StyleSheet.create({
  // A sideways scroll row inside the page's scroll grows to fill the screen unless told not to
  bleed: {
    marginHorizontal: -layout.screenEdge,
    flexGrow: 0,
    flexShrink: 0,
  },
  chipRow: {
    gap: space[8],
    paddingHorizontal: layout.screenEdge,
  },
  featured: {
    overflow: 'hidden',
    borderRadius: radius.medium,
    borderBottomRightRadius: space[48],
    backgroundColor: c.surface,
  },
  featuredArt: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: c.surfaceWarm,
  },
  featuredText: {
    gap: space[4],
    padding: space[16],
  },
  featuredEyebrow: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.highlight,
  },
  featuredTitle: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  featuredMeta: {
    ...type.caption,
    color: c.inkMuted,
  },
  list: {
    gap: space[8],
  },
  body: {
    ...type.body,
    color: c.inkMuted,
  },
}));
