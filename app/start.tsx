import { Image } from 'expo-image';
import { Redirect, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Appear } from '@/components/Appear';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { Screen } from '@/components/Screen';
import { layout, letterSpacing, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { quizQuestions } from '@/data/quiz';
import { useAuth } from '@/hooks/useAuth';
import { firstNameFrom, isNewAccount } from '@/lib/auth';

// Artwork cut from the Week 8 hi-fi "02D · Account created" design, not redrawn
const hero = require('@/assets/images/account-created-hero.png');
// Names longer than this always go on their own line under "Welcome,". Shorter names stay
// on the same line when there's room, and wrap after "Welcome," on narrow phones
const NAME_SAME_LINE_MAX = 7;
// The artwork never grows past its size in the design
const HERO_MAX_HEIGHT = 360;

// Where a brand-new account lands: "Welcome, [name]" from the design, then Start guidance opens
// the first quiz question. Returning people skip it and go straight to Home
export default function StartScreen() {
  const { session } = useAuth();
  if (!isNewAccount(session?.user)) return <Redirect href="/home" />;
  return <StartContent />;
}

function StartContent() {
  const styles = useStyles();
  const router = useRouter();
  const c = useColors();
  const { g } = useTheme();
  const { session } = useAuth();
  const firstName = firstNameFrom(session?.user.user_metadata);
  const greeting = !firstName
    ? 'Welcome'
    : firstName.length > NAME_SAME_LINE_MAX
      ? `Welcome,\n${firstName}`
      : `Welcome, ${firstName}`;

  return (
    <Screen compact>
      {/* Dec 1 blend: the art sits in a Warm Care block with one big curved corner, like the collage pages */}
      <View style={[styles.heroWrap, { boxShadow: g.shadowPaper }]}>
        <Image source={hero} style={styles.hero} contentFit="cover" contentPosition="bottom" accessible={false} accessibilityLabel="" />
      </View>

      <Appear style={styles.text}>
        <Text style={styles.eyebrow}>Getting started</Text>
        {/* Copy from the clickable prototype. With no name it says just "Welcome" */}
        <Text style={styles.title} accessibilityRole="header">
          {greeting}
        </Text>
        <Text style={styles.body}>
          Next is the full guidance quiz: about 7 to 10 questions, depending on the areas you pick.
        </Text>
      </Appear>

      <Appear order={1} style={styles.facts}>
        {facts.map((f, i) => (
          <View key={f.label} style={[styles.fact, { boxShadow: g.shadowLift }]}>
            <View style={[styles.factIcon, { backgroundColor: [g.clay, g.green, g.waveBlue][i] }]}>
              <Icon name={f.icon} size={sizes.icon.medium} color={c.ink} />
            </View>
            <Text style={styles.factLabel}>{f.label}</Text>
          </View>
        ))}
      </Appear>

      <View style={styles.actions}>
        <Button label="Start guidance" onPress={() => router.push(`/quiz/${quizQuestions[0].id}`)} />
        <Pressable onPress={() => router.replace('/explore')} accessibilityRole="link" accessibilityLabel="Explore first" style={styles.link}>
          <Text style={styles.linkText}>Explore first</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

// The three cards restate the prototype's lines: about 3 minutes, skip what you like, save and exit anytime
const facts: { label: string; icon: IconName }[] = [
  { label: 'About 3 minutes', icon: 'clock' },
  { label: 'Skip any question', icon: 'check' },
  { label: 'Save and exit anytime', icon: 'saved' },
];

const useStyles = makeStyles((c) => StyleSheet.create({
  // The artwork shrinks before any text does, so the screen fits in one view
  heroWrap: {
    flex: 3,
    minHeight: space[48],
    maxHeight: HERO_MAX_HEIGHT,
    marginHorizontal: -layout.screenEdge,
    marginTop: -space[8],
    overflow: 'hidden',
    borderBottomRightRadius: space[48] * 3,
    backgroundColor: c.surfaceWarm,
  },
  hero: {
    flex: 1,
  },
  text: {
    gap: space[12],
    paddingHorizontal: space[16],
    paddingTop: space[8],
  },
  eyebrow: {
    ...type.caption,
    fontWeight: '700',
    letterSpacing: letterSpacing.eyebrow,
    textTransform: 'uppercase',
    color: c.highlight,
  },
  title: {
    ...type.display,
    color: c.brand,
  },
  facts: {
    flexDirection: 'row',
    gap: space[8],
  },
  fact: {
    flex: 1,
    gap: space[8],
    padding: space[12],
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  factIcon: {
    width: space[32],
    height: space[32],
    borderTopLeftRadius: radius.pill,
    borderTopRightRadius: radius.pill,
    borderBottomLeftRadius: space[8],
    borderBottomRightRadius: space[8],
    alignItems: 'center',
    justifyContent: 'center',
  },
  factLabel: {
    ...type.caption,
    fontWeight: '600',
    color: c.ink,
  },
  link: {
    minHeight: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkText: {
    ...type.label,
    color: c.accent,
  },
  body: {
    ...type.body,
    color: c.inkMuted,
  },
  actions: {
    gap: space[4],
    marginTop: 'auto',
    paddingTop: space[16],
  },
}));
