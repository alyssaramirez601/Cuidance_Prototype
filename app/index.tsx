import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { colors, fontFamily, layout, letterSpacing, radius, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { previewCopy } from '@/data/appCopy';

// Dec 1 Welcome revamp (Alyssa's light and dark designs). The painted hero, the underline under "you"
// and the three tiles are cut from her design files, not redrawn. The logo is the real logo file on top
const art = {
  light: {
    hero: require('@/assets/welcome/hero-light.png'),
    swoosh: require('@/assets/welcome/swoosh-light.png'),
    tiles: [require('@/assets/welcome/tile-guidance-light.png'), require('@/assets/welcome/tile-notes-light.png'), require('@/assets/welcome/tile-quiz-light.png')],
  },
  dark: {
    hero: require('@/assets/welcome/hero-dark.png'),
    swoosh: require('@/assets/welcome/swoosh-dark.png'),
    tiles: [require('@/assets/welcome/tile-guidance-dark.png'), require('@/assets/welcome/tile-notes-dark.png'), require('@/assets/welcome/tile-quiz-dark.png')],
  },
};
// The hero's top is Grounded Green in both modes, so the reversed logo sits on it in both
const LOGO = require('@/assets/logo/logo-horizontal-light.png');

// Width / height of each image file, so they scale without stretching
const HERO_RATIO = 816 / 650;
const SWOOSH_RATIO = 234 / 48;
const LOGO_RATIO = 1028 / 222;
// Logo version 4 full lockup minimum width, from CLAUDE.md
const LOGO_WIDTH = 160;

const helps = [
  { title: 'Personalized guidance', body: 'Guidance based on what you choose to share.' },
  { title: 'Product and ingredient notes', body: 'Understand what is in a product before you buy.' },
  { title: 'Try the quiz first', body: 'Preview a few questions before making an account.' },
];

export default function WelcomeScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { scheme } = useTheme();
  const { hero, swoosh, tiles } = art[scheme];
  const { g } = useTheme();

  return (
    <Screen background={g.welcomePage}>
      <View style={styles.heroWrap}>
        <Image source={hero} style={styles.hero} contentFit="cover" accessible={false} accessibilityLabel="" />
        <Image source={LOGO} style={styles.logo} contentFit="contain" accessibilityLabel="Cuidance" />
      </View>

      <View style={[styles.intro, styles.textInset]}>
        <View accessible accessibilityRole="header" accessibilityLabel="Care that feels like you.">
          <Text style={styles.title}>Care that</Text>
          <View style={styles.titleLine}>
            <Text style={styles.title}>feels like </Text>
            <View>
              <Text style={styles.title}>you.</Text>
              {/* The painted underline from the design, decoration only */}
              <Image source={swoosh} style={styles.swoosh} contentFit="contain" accessible={false} accessibilityLabel="" />
            </View>
          </View>
        </View>
        <Text style={styles.body}>From hair to skin to the ingredients in between, guidance shaped around you.</Text>
        <Text style={styles.body}>
          Tell us what you want to explore, and Cuidance will help explain what may fit and why.
        </Text>
      </View>

      <View style={styles.textInset}>
        <Text style={styles.eyebrow}>What Cuidance helps with</Text>
        {helps.map((item, index) => (
          <View key={item.title} style={[styles.helpRow, index > 0 && styles.helpRowDivider]}>
            <Image source={tiles[index]} style={styles.tile} contentFit="cover" accessible={false} accessibilityLabel="" />
            <View style={styles.helpText}>
              <Text style={styles.helpTitle}>{item.title}</Text>
              <Text style={styles.helpBody}>{item.body}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Button label="Create account" lightColors onPress={() => router.push('/create-account')} />
        {/* Keeps the "Try the quiz first" promise above: a guest preview of the four Getting started questions */}
        {/* Themed, not lightColors: in dark mode a white pill outshone Create account (Dec 1 audit) */}
        <Button label={previewCopy.tryQuiz} style="secondary" onPress={() => router.push('/preview')} />
        <Pressable
          onPress={() => router.push('/sign-in')}
          accessibilityRole="link"
          accessibilityLabel="Already have an account? Sign in"
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Already have an account? Sign in</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

// Text colors from the design: on the dark page, cream headline and body with a peach eyebrow; on
// the light page, Grounded Green headline. All pairs are 4.5:1 or more
const useStyles = makeStyles((c, g) => {
  const dark = g.welcomePage === '#0A2619';
  return StyleSheet.create({
    // The artwork runs edge to edge, so it steps out of the screen padding
    heroWrap: {
      marginHorizontal: -layout.screenEdge,
      marginTop: -space[24],
    },
    hero: {
      width: '100%',
      aspectRatio: HERO_RATIO,
    },
    logo: {
      position: 'absolute',
      left: layout.screenEdge,
      top: space[24],
      width: LOGO_WIDTH,
      height: LOGO_WIDTH / LOGO_RATIO,
    },
    textInset: {
      paddingHorizontal: space[8],
    },
    intro: {
      gap: space[16],
    },
    titleLine: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    title: {
      fontFamily: fontFamily.display,
      fontSize: type.display.fontSize + space[4],
      lineHeight: type.display.lineHeight + space[4],
      color: dark ? colors.dark.ink : colors.light.brand,
    },
    swoosh: {
      position: 'absolute',
      left: -space[24],
      right: -space[8],
      bottom: -space[8],
      aspectRatio: SWOOSH_RATIO,
    },
    body: {
      ...type.body,
      color: dark ? colors.dark.ink : c.inkMuted,
    },
    eyebrow: {
      ...type.caption,
      fontFamily: type.label.fontFamily,
      color: dark ? colors.dark.featureEyebrow : c.highlight,
      textTransform: 'uppercase',
      letterSpacing: letterSpacing.eyebrow,
      marginBottom: space[8],
    },
    helpRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space[16],
      paddingVertical: space[12],
    },
    helpRowDivider: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: dark ? '#4A5F54' : c.border,
    },
    tile: {
      width: space[48] + space[12],
      height: space[48] + space[12],
      borderRadius: radius.small,
    },
    helpText: {
      flex: 1,
      gap: space[4],
    },
    helpTitle: {
      ...type.label,
      color: dark ? colors.dark.ink : colors.light.brand,
    },
    helpBody: {
      ...type.caption,
      color: dark ? colors.dark.ink : c.inkMuted,
    },
    // Room between the two buttons (Alyssa, Dec 1); the Sign in link keeps its own 44 high touch area
    actions: {
      gap: space[12],
    },
    link: {
      minHeight: layout.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
    linkLabel: {
      ...type.label,
      color: dark ? colors.dark.ink : c.accent,
    },
  });
});
