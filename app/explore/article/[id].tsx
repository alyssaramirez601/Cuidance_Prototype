import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { AddToBoardSheet } from '@/components/AddToBoardSheet';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { layout, letterSpacing, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';
import { areaLabels, savedCopy } from '@/data/appCopy';
import { educationCopy } from '@/data/exploreCopy';
import { useAuth } from '@/hooks/useAuth';
import { articleArt, findArticle } from '@/lib/explore';

// Prototype screen 13. The safety line sits in its own box, never inside the paragraphs
export default function ArticleScreen() {
  const styles = useStyles();
  const c = useColors();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const article = findArticle(id);
  const { session } = useAuth();
  const [boardOpen, setBoardOpen] = useState(false);

  if (!article) {
    return (
      <Screen>
        <PageHeader title={educationCopy.notFoundTitle} intro={educationCopy.notFoundBody} backTo="/explore/education" />
        <Button label={educationCopy.backToEducation} onPress={() => router.navigate('/explore/education')} />
      </Screen>
    );
  }

  const label = areaLabels[article.area];
  return (
    <Screen>
      <PageHeader title={educationCopy.title} backTo="/explore/education" />
      {/* Dec 1 blend: an edge-to-edge hero with one curved corner, then an editorial title block */}
      <Image source={articleArt(article.id)} style={styles.hero} contentFit="cover" accessible={false} accessibilityLabel="" />
      <View style={styles.titleBlock}>
        <Text style={styles.eyebrow}>{article.kind}</Text>
        <Text style={styles.title} accessibilityRole="header">
          {article.title}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaPill}>{label.charAt(0).toUpperCase() + label.slice(1)}</Text>
          <Text style={styles.metaPill}>{educationCopy.readTime(article.minutes)}</Text>
        </View>
      </View>
      {session ? (
        <>
          <Button label={savedCopy.addToBoard} style="secondary" onPress={() => setBoardOpen(true)} />
          <AddToBoardSheet
            visible={boardOpen}
            onClose={() => setBoardOpen(false)}
            userId={session.user.id}
            kind="article"
            pinRef={article.id}
          />
        </>
      ) : null}
      {article.paragraphs.map((paragraph, i) => (
        <Text key={paragraph.slice(0, 40)} style={i === 0 ? styles.lead : styles.body}>
          {paragraph}
        </Text>
      ))}

      {article.fromAdmin ? (
        // Admin guidance only has a summary so far; say so plainly instead of filling it in
        <View style={styles.comingNote}>
          <Text style={styles.comingText}>{educationCopy.fromAdminNote}</Text>
          {article.fromAdmin.source ? <Text style={styles.comingSource}>{educationCopy.byLine(article.fromAdmin.source)}</Text> : null}
        </View>
      ) : null}

      {article.safety ? (
        <View style={styles.safety} accessibilityRole="alert">
          <Icon name="alert" size={sizes.icon.medium} color={c.alert} />
          <Text style={styles.safetyText}>{article.safety}</Text>
        </View>
      ) : null}

      {article.sources.length ? (
      <View style={styles.sources}>
        <Text style={styles.heading} accessibilityRole="header">
          {educationCopy.sourcesTitle}
        </Text>
        {article.sources.map((source) => (
          <Pressable
            key={source.url}
            onPress={() => Linking.openURL(source.url)}
            accessibilityRole="link"
            accessibilityLabel={source.title}
            style={styles.source}
          >
            <Text style={styles.link}>{source.title}</Text>
          </Pressable>
        ))}
      </View>
      ) : null}
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  hero: {
    marginHorizontal: -layout.screenEdge,
    aspectRatio: 3 / 2,
    borderBottomRightRadius: space[48] * 2,
    backgroundColor: c.surfaceWarm,
  },
  titleBlock: {
    gap: space[8],
  },
  eyebrow: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.highlight,
  },
  title: {
    ...type.heading,
    color: c.brand,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[8],
  },
  metaPill: {
    ...type.caption,
    color: c.ink,
    paddingHorizontal: space[12],
    paddingVertical: space[4],
    borderRadius: radius.pill,
    backgroundColor: c.surfaceWarm,
    overflow: 'hidden',
  },
  lead: {
    ...type.title,
    fontFamily: type.heading.fontFamily,
    color: c.ink,
  },
  body: {
    ...type.body,
    color: c.ink,
  },
  safety: {
    flexDirection: 'row',
    gap: space[12],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.alertSurface,
  },
  safetyText: {
    ...type.body,
    color: c.ink,
    flex: 1,
  },
  comingNote: {
    gap: space[4],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surfaceWarm,
  },
  comingText: {
    ...type.body,
    color: c.ink,
  },
  comingSource: {
    ...type.caption,
    color: c.inkMuted,
  },
  sources: {
    gap: space[4],
  },
  heading: {
    ...type.title,
    color: c.ink,
  },
  source: {
    minHeight: layout.minTouchTarget,
    justifyContent: 'center',
  },
  link: {
    ...type.label,
    color: c.accent,
  },
}));
