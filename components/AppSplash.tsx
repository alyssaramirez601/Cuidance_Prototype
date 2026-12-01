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

// Splash v2 (Dec 1, Alyssa's ChatGPT concept): a calm brand reveal. The official logo fades in and
// rises, then cut-paper waves rise from the bottom, then the blue arch and the dots. The art is
// Alyssa's concept image cut into one picture per shape (its screen-print grain kept, nothing
// redrawn), so each shape moves on its own. Each hill is filled in behind the shapes in front of it,
// so nothing shows a gap while it slides up. Positions are in the concept's 941 x 1672 frame.
const ART_W = 941;
const ART_H = 1672;
// The highest point of the art (the top of the blue arch)
const ART_TOP = 1053;
// Room the logo and greeting need above the art
const MIN_OPEN_SPACE = 300;

type LayerKey = 'blue' | 'clay' | 'orange' | 'terra' | 'cream' | 'green' | 'dots';
const LAYERS: { key: LayerKey; x: number; y: number; w: number; h: number }[] = [
  { key: 'dots', x: 0, y: 1123, w: 940, h: 347 },
  { key: 'blue', x: 521, y: 1053, w: 420, h: 619 },
  { key: 'clay', x: 241, y: 1201, w: 446, h: 471 },
  { key: 'orange', x: 688, y: 1200, w: 253, h: 472 },
  { key: 'terra', x: 0, y: 1251, w: 410, h: 421 },
  { key: 'cream', x: 0, y: 1262, w: 941, h: 410 },
  { key: 'green', x: 0, y: 1309, w: 941, h: 363 },
];
// The waves rise about 100 ms apart, ground first, so each hill comes up from behind the one in front
const WAVES: LayerKey[] = ['green', 'cream', 'terra', 'orange', 'clay'];

const ART = {
  light: {
    logo: require('@/assets/logo/logo-horizontal-green.png'),
    dots: require('@/assets/splash/splash2-dots-light.png'),
    blue: require('@/assets/splash/splash2-blue-light.png'),
    clay: require('@/assets/splash/splash2-clay-light.png'),
    orange: require('@/assets/splash/splash2-orange-light.png'),
    terra: require('@/assets/splash/splash2-terra-light.png'),
    cream: require('@/assets/splash/splash2-cream-light.png'),
    green: require('@/assets/splash/splash2-green-light.png'),
  },
  dark: {
    logo: require('@/assets/logo/logo-horizontal-light.png'),
    dots: require('@/assets/splash/splash2-dots-dark.png'),
    blue: require('@/assets/splash/splash2-blue-dark.png'),
    clay: require('@/assets/splash/splash2-clay-dark.png'),
    orange: require('@/assets/splash/splash2-orange-dark.png'),
    terra: require('@/assets/splash/splash2-terra-dark.png'),
    cream: require('@/assets/splash/splash2-cream-dark.png'),
    green: require('@/assets/splash/splash2-green-dark.png'),
  },
};
// The logo file is 1028 x 222
const LOGO_RATIO = 1028 / 222;
const LOGO_MAX_W = 280;

const HOLD_MS = { full: 400, quick: 160 };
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
  const logoW = Math.min(LOGO_MAX_W, box.width * 0.72);
  // The full sequence plays on the first open of the day; quick and Reduce Motion show the finished art
  const animate = variant === 'full' && !reduced;

  // 0 = start, 1 = in place
  const [v] = useState(() => ({
    logo: new Animated.Value(reduced ? 1 : 0),
    waves: WAVES.map(() => new Animated.Value(animate ? 0 : 1)),
    arch: new Animated.Value(animate ? 0 : 1),
    out: new Animated.Value(1),
  }));

  useEffect(() => {
    const finish = () =>
      Animated.timing(v.out, { toValue: 0, duration: 220, delay: HOLD_MS[variant], useNativeDriver }).start(() => onDone());
    if (reduced) {
      const id = setTimeout(finish, 400);
      return () => clearTimeout(id);
    }
    const to = (value: Animated.Value, duration: number, delay: number) =>
      Animated.timing(value, { toValue: 1, duration, delay, easing: easeOut, useNativeDriver });
    const sequence = animate
      ? Animated.parallel([
          to(v.logo, 400, 0),
          ...v.waves.map((w, i) => to(w, 520, 200 + i * 100)),
          to(v.arch, 450, 650),
        ])
      : to(v.logo, 220, 0);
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
    if (key === 'blue') return { opacity: v.arch, ...rise(v.arch, 24) };
    return { opacity: v.arch }; // the dots fade in with the arch
  };

  return (
    <Animated.View
      onLayout={onLayout}
      style={[StyleSheet.absoluteFill, styles.root, { opacity: v.out }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={firstName ? `Cuidance. Welcome back, ${firstName}` : 'Cuidance. Welcome back'}
    >
      {/* The art keeps the concept's frame, scaled to the screen width and pinned to the bottom */}
      <View style={[styles.art, { width: box.width, height: artHeight, bottom: -artDrop }]} pointerEvents="none">
        {LAYERS.map((l) => (
          <Animated.Image
            key={l.key}
            source={art[l.key]}
            resizeMode="stretch"
            style={[{ position: 'absolute', left: l.x * scale, top: l.y * scale, width: l.w * scale, height: l.h * scale }, styleFor(l.key)]}
          />
        ))}
      </View>

      <Animated.View style={[styles.center, { height: openSpace, opacity: v.logo }, rise(v.logo, 8)]} pointerEvents="none">
        <Image source={art.logo} style={{ width: logoW, height: logoW / LOGO_RATIO }} resizeMode="contain" />
        <Text style={styles.hello}>{firstName ? `Welcome back, ${firstName}` : 'Welcome back'}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    // Warm Care, the same as the phone's own launch screen in app.json, so the hand-off is seamless
    root: {
      backgroundColor: c.surfaceWarm,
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
      gap: space[24],
    },
    // The bigger Newsreader greeting Alyssa asked for on Nov 25
    hello: {
      ...type.heading,
      fontFamily: fontFamily.display,
      color: c.ink,
      textAlign: 'center',
      paddingHorizontal: layout.screenEdge,
    },
  }),
);
