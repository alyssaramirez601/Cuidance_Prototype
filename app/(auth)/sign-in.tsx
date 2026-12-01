import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { OrDivider } from '@/components/OrDivider';
import { Screen } from '@/components/Screen';
import { Tabs } from '@/components/Tabs';
import { TextInput } from '@/components/TextInput';
import { Icon } from '@/components/Icon';
import { colors, fontFamily, layout, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { isGoogleSignInAvailable, useGoogleSignIn } from '@/hooks/useGoogleSignIn';
import { signIn } from '@/lib/auth';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
// Same collage strip as Create account; the Week 8 Sign in design uses the same artwork
// Dec 1 design: the collage strip cut from Alyssa's new Sign in designs, one per mode
const footerArt = {
  light: require('@/assets/welcome/signin-footer-light.png'),
  dark: require('@/assets/welcome/signin-footer-dark.png'),
};
// Dec 1: recut from Alyssa's fixed mockups so the arch is whole. Each mode has its own crop
const FOOTER_RATIO = { light: 816 / 189, dark: 816 / 232 };
const heroArt = {
  light: require('@/assets/welcome/hero-light.png'),
  dark: require('@/assets/welcome/hero-dark.png'),
};
// Short enough that the whole form still fits on one screen (CLAUDE.md); the art crops from the top
const HERO_HEIGHT = space[48] * 4 + space[24];
const authTabs = [
  { key: 'create', label: 'Create account' },
  { key: 'sign-in', label: 'Sign in' },
];

export default function SignInScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { scheme, g } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const { isGoogleLoading, googleError, startGoogleSignIn } = useGoogleSignIn();
  const errorMessage = formError || googleError;

  const isValid = EMAIL_PATTERN.test(email.trim()) && password.length > 0;

  async function handleSubmit() {
    setFormError('');
    setIsSubmitting(true);
    const result = await signIn(email, password);
    setIsSubmitting(false);
    // On success the sign-in listener moves the person to the next screen
    if (!result.ok) {
      setFormError(result.message);
    }
  }

  function goToCreateAccount() {
    router.replace('/create-account');
  }

  return (
    <Screen compact bleedBottom background={g.welcomePage}>
      {/* Dec 1 design: the Welcome collage at the top, with Back on it */}
      <View style={styles.hero}>
        <Image source={heroArt[scheme]} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="bottom" accessible={false} accessibilityLabel="" />
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={styles.back}
        >
          <Icon name="back" size={sizes.icon.large} color={colors.light.onBrand} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
      </View>

      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Welcome back.
        </Text>
        <Text style={styles.subtitle}>Pick up where you left off.</Text>
      </View>

      <Tabs tabs={authTabs} activeKey="sign-in" onChange={(key) => key === 'create' && goToCreateAccount()} />

      <TextInput
        label="Email"
        placeholder="name@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        isPassword
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        textContentType="password"
      />

      {errorMessage ? (
        <Text accessibilityLiveRegion="polite" style={styles.formError}>
          {errorMessage}
        </Text>
      ) : null}

      {/* Pushes the button toward the bottom of the screen, like the design */}
      <View style={styles.spacer} />

      <Button
        label={isSubmitting ? 'Signing in' : 'Sign in'}
        onPress={handleSubmit}
        state={isValid ? undefined : 'disabled'}
        loading={isSubmitting}
      />

      {isGoogleSignInAvailable ? (
        <>
          <OrDivider />

          <Button
            label={isGoogleLoading ? 'Opening Google' : 'Continue with Google'}
            onPress={startGoogleSignIn}
            style="secondary"
            loading={isGoogleLoading}
            state={isSubmitting ? 'disabled' : undefined}
          />
        </>
      ) : null}

      <Pressable
        onPress={goToCreateAccount}
        accessibilityRole="link"
        accessibilityLabel="New to Cuidance? Create account"
        style={styles.link}
      >
        <Text style={styles.linkLabel}>New to Cuidance? Create account</Text>
      </Pressable>

      {/* Pinned to the bottom edge, so there's no empty band under it on tall phones */}
      <Image source={footerArt[scheme]} style={[styles.footerArt, { aspectRatio: FOOTER_RATIO[scheme] }]} contentFit="cover" contentPosition="bottom" accessible={false} accessibilityLabel="" />
    </Screen>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  hero: {
    height: HERO_HEIGHT,
    marginHorizontal: -layout.screenEdge,
    marginTop: -space[8],
  },
  back: {
    position: 'absolute',
    top: space[8],
    left: space[16],
    minHeight: layout.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[4],
  },
  backText: {
    ...type.label,
    color: colors.light.onBrand,
  },
  header: {
    gap: space[4],
  },
  spacer: {
    flex: 2,
  },
  title: {
    fontFamily: fontFamily.display,
    fontSize: type.display.fontSize,
    lineHeight: type.display.lineHeight,
    color: g.welcomePage === '#0A2619' ? colors.dark.ink : colors.light.brand,
  },
  subtitle: {
    ...type.body,
    color: c.inkMuted,
  },
  formError: {
    ...type.body,
    color: c.error,
  },
  link: {
    minHeight: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkLabel: {
    ...type.label,
    color: c.accent,
  },
  // Pushed to the bottom by marginTop auto; the spare height goes above it, never below
  footerArt: {
    marginTop: 'auto',
    marginHorizontal: -layout.screenEdge,
    marginBottom: -space[8],
  },
}));
