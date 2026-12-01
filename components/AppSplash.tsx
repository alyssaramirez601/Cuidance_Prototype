import { useEffect, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, View, useWindowDimensions, type LayoutChangeEvent } from 'react-native';

import { Text } from '@/components/Text';
import { fontFamily, layout, space, type } from '@/constants/tokens';
import { useNativeDriver, useReducedMotion } from '@/hooks/useMotion';
import { makeStyles, useTheme } from '@/hooks/useTheme';

export type SplashVariant = 'full' | 'quick';

type AppSplashProps = {
  variant: SplashVariant;
  firstName: string;
  onDone: () => void;
};

// Splash v3 (Dec 1, Alyssa's light and dark designs): a calm brand reveal. The official logo (the
// mark over the wordmark, from the logo files) fades in and rises, then the cut-paper waves rise
// from the bottom, then the leaves, blue sun and dots. Each mode's art is cut from Alyssa's own
// design for that mode, one picture per shape with its screen-print grain, nothing redrawn. Each
// shape is filled in behind the shapes in front of it, so nothing shows a gap while it slides up.
// Positions are in the designs' 941 x 1672 frame.
const ART_W = 941;
const ART_H = 1672;
// The highest point of the art (the top of the dots)
const ART_TOP = 1018;
// Room the logo and greeting need above the art
const MIN_OPEN_SPACE = 320;

type LayerKey = 'dots' | 'blue' | 'leaf' | 'terra' | 'cream1' | 'olive' | 'cream2' | 'green';
type Layer = { key: LayerKey; x: number; y: number; w: number; h: number };
// Back to front. The two modes are drawn a little differently, so each has its own positions
const LAYERS: Record<'light' | 'dark', Layer[]> = {
  light: [
    { key: 'dots', x: 80, y: 1032, w: 861, h: 631 },
    { key: 'blue', x: 413, y: 1158, w: 528, h: 514 },
    { key: 'leaf', x: 79, y: 1201, w: 639, h: 471 },
    { key: 'terra', x: 0, y: 1385, w: 743, h: 287 },
    { key: 'cream1', x: 0, y: 1283, w: 941, h: 389 },
    { key: 'olive', x: 104, y: 1316, w: 837, h: 356 },
    { key: 'cream2', x: 545, y: 1467, w: 396, h: 205 },
    { key: 'green', x: 140, y: 1487, w: 801, h: 185 },
  ],
  dark: [
    { key: 'dots', x: 633, y: 1018, w: 308, h: 180 },
    { key: 'blue', x: 580, y: 1105, w: 361, h: 567 },
    { key: 'leaf', x: 355, y: 1145, w: 586, h: 527 },
    { key: 'terra', x: 0, y: 1250, w: 829, h: 422 },
    { key: 'cream1', x: 0, y: 1251, w: 941, h: 421 },
    { key: 'olive', x: 203, y: 1318, w: 738, h: 354 },
    { key: 'green', x: 0, y: 1456, w: 941, h: 216 },
  ],
};
// The waves rise about 180 ms apart, ground first, so each band comes up from behind the one in front
const WAVES: LayerKey[] = ['green', 'cream2', 'olive', 'cream1', 'terra'];

const ART: Record<'light' | 'dark', Partial<Record<LayerKey | 'mark' | 'word', number>>> = {
  light: {
    mark: require('@/assets/splash/mark.png'),
    word: require('@/assets/splash/wordmark-green.png'),
      dots: require('@/assets/splash/splash3-dots-light.png'),
      blue: require('@/assets/splash/splash3-blue-light.png'),
      leaf: require('@/assets/splash/splash3-leaf-light.png'),
      terra: require('@/assets/splash/splash3-terra-light.png'),
      cream1: require('@/assets/splash/splash3-cream1-light.png'),
      olive: require('@/assets/splash/splash3-olive-light.png'),
      cream2: require('@/assets/splash/splash3-cream2-light.png'),
      green: require('@/assets/splash/splash3-green-light.png'),
  },
  dark: {
    mark: require('@/assets/splash/mark-light.png'),
    word: require('@/assets/splash/wordmark-light.png'),
      dots: require('@/assets/splash/splash3-dots-dark.png'),
      blue: require('@/assets/splash/splash3-blue-dark.png'),
      leaf: require('@/assets/splash/splash3-leaf-dark.png'),
      terra: require('@/assets/splash/splash3-terra-dark.png'),
      cream1: require('@/assets/splash/splash3-cream1-dark.png'),
      olive: require('@/assets/splash/splash3-olive-dark.png'),
      green: require('@/assets/splash/splash3-green-dark.png'),
  },
};
// The mark (255 x 211) and wordmark (723 x 163) cut from the official logo file
const MARK_RATIO = 255 / 211;
const WORD_RATIO = 723 / 163;

// Dec 1 (Alyssa): the first cut was too fast to see. The full sequence now takes about 3 seconds
const HOLD_MS = { full: 900, quick: 400 };
const easeOut = Easing.out(Easing.cubic);

export function AppSplash({ variant, firstName, onDone }: AppSplashProps) {
  const { scheme } = useTheme();
  const styles = useStyles();
  const reduced = useReducedMotion();
  // The splash measures its own box, which can differ from the browser window on a phone
  const win = useWindowDimensions();
  const [box, setBox] = useState({ width: win.width, height: win.height });
  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width && height && (width !== box.width || height !== box.height)) setBox({ width, height });
  };
  const art = ART[scheme];
  const scale = box.width / ART_W;
  const artHeight = ART_H * scale;
  // The logo sits in the middle of the open space above the art. On short phones the art slides
  // down past the bottom edge to keep that space
  const naturalSpace = box.height - (ART_H - ART_TOP) * scale;
  const artDrop = Math.max(0, MIN_OPEN_SPACE - naturalSpace);
  const openSpace = naturalSpace + artDrop;
  const wordW = Math.min(240, box.width * 0.58);
  const markW = wordW * 0.42;
  // The full sequence plays on the first open of the day; quick and Reduce Motion show the finished art
  const animate = variant === 'full' && !reduced;

  // 0 = start, 1 = in place
  const [v] = useState(() => ({
    logo: new Animated.Value(reduced ? 1 : 0),
    waves: WAVES.map(() => new Animated.Value(animate ? 0 : 1)),
    details: new Animated.Value(animate ? 0 : 1),
    out: new Animated.Value(1),
  }));

  useEffect(() => {
    const finish = () =>
      Animated.timing(v.out, { toValue: 0, duration: 400, delay: HOLD_MS[variant], useNativeDriver }).start(() => onDone());
    if (reduced) {
      const id = setTimeout(finish, 400);
      return () => clearTimeout(id);
    }
    const to = (value: Animated.Value, duration: number, delay: number) =>
      Animated.timing(value, { toValue: 1, duration, delay, easing: easeOut, useNativeDriver });
    const sequence = animate
      ? Animated.parallel([to(v.logo, 700, 0), ...v.waves.map((w, i) => to(w, 900, 500 + i * 180)), to(v.details, 800, 1500)])
      : to(v.logo, 400, 0);
    sequence.start(finish);
    return () => sequence.stop();
    // The splash plays once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rise = (value: Animated.Value, distance: number) => ({
    transform: [{ translateY: value.interpolate({ inputRange: [0, 1], outputRange: [distance, 0] }) }],
  });
  const styleFor = (key: LayerKey) => {
    const wave = WAVES.indexOf(key);
    if (wave >= 0) return rise(v.waves[wave], 220 * scale + 40);
    if (key === 'dots') return { opacity: v.details };
    // The blue sun and the leaves rise a little as they appear
    return { opacity: v.details, ...rise(v.details, 24) };
  };

  return (
    <Animated.View
      onLayout={onLayout}
      style={[StyleSheet.absoluteFill, styles.root, { opacity: v.out }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={firstName ? `Cuidance. Welcome back, ${firstName}` : 'Cuidance. Welcome back'}
    >
      {/* The art keeps the designs' frame, scaled to the screen width and pinned to the bottom */}
      <View style={[styles.art, { width: box.width, height: artHeight, bottom: -artDrop }]} pointerEvents="none">
        {LAYERS[scheme].map((l) => (
          <Animated.Image
            key={l.key}
            source={art[l.key]}
            resizeMode="stretch"
            style={[{ position: 'absolute', left: l.x * scale, top: l.y * scale, width: l.w * scale, height: l.h * scale }, styleFor(l.key)]}
          />
        ))}
      </View>

      <Animated.View style={[styles.center, { height: openSpace, opacity: v.logo }, rise(v.logo, 8)]} pointerEvents="none">
        <Image source={art.mark} style={{ width: markW, height: markW / MARK_RATIO }} resizeMode="contain" />
        <Image source={art.word} style={{ width: wordW, height: wordW / WORD_RATIO, marginTop: space[8] }} resizeMode="contain" />
        <Text style={styles.hello}>{firstName ? `Welcome back, ${firstName}` : 'Welcome back'}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const useStyles = makeStyles((c, g) =>
  StyleSheet.create({
    // The paper the designs were painted on, also used by the phone's own launch screen (app.json)
    root: {
      backgroundColor: g.splashPage,
      overflow: 'hidden',
      zIndex: 10,
    },
    art: {
      position: 'absolute',
      left: 0,
      bottom: 0,
    },
    center: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    // The bigger Newsreader greeting Alyssa asked for on Nov 25
    hello: {
      ...type.heading,
      fontFamily: fontFamily.display,
      color: c.ink,
      textAlign: 'center',
      marginTop: space[24],
      paddingHorizontal: layout.screenEdge,
    },
  }),
);
