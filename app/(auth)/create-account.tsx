import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { Checkbox } from '@/components/Checkbox';
import { OrDivider } from '@/components/OrDivider';
import { PrivacySheet } from '@/components/PrivacySheet';
import { Screen } from '@/components/Screen';
import { Tabs } from '@/components/Tabs';
import { TextInput } from '@/components/TextInput';
import { Icon } from '@/components/Icon';
import { colors, layout, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { isGoogleSignInAvailable, useGoogleSignIn } from '@/hooks/useGoogleSignIn';
import { signUp } from '@/lib/auth';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const MIN_PASSWORD_LENGTH = 8;
const PRIVACY_LABEL = 'I\u2019ve reviewed Privacy & Trust. My answers are used to shape my guidance, and my data is not sold.';
// Cut from the bottom of the Week 8 hi-fi "02 · Create account" design
// Dec 1 design: the collage strip cut from Alyssa's new Sign in designs, one per mode
const footerArt = {
  light: require('@/assets/welcome/create-footer-light.png'),
  dark: require('@/assets/welcome/create-footer-dark.png'),
};
// Dec 1: recut from Alyssa's fixed mockups so the arch is whole. Each mode has its own crop
const FOOTER_RATIO = { light: 831 / 227, dark: 831 / 231 };
// The strip never grows past its height in the design
const authTabs = [
  { key: 'create', label: 'Create account' },
  { key: 'sign-in', label: 'Sign in' },
];

export default function CreateAccountScreen() {
  const styles = useStyles();
  const router = useRouter();
  const { scheme, g, c } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Starts unchecked (CLAUDE.md forms rule)
  const [agreed, setAgreed] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const { isGoogleLoading, googleError, startGoogleSignIn } = useGoogleSignIn();
  const errorMessage = formError || googleError;

  const isValid =
    name.trim().length > 0 &&
    EMAIL_PATTERN.test(email.trim()) &&
    password.length >= MIN_PASSWORD_LENGTH &&
    agreed;

  function goToSignIn() {
    router.replace('/sign-in');
  }

  async function handleSubmit() {
    setFormError('');
    setIsSubmitting(true);
    const result = await signUp(name, email, password);
    setIsSubmitting(false);
    // On success the sign-in listener moves the person to the next screen
    if (!result.ok) {
      setFormError(result.message);
    }
  }

  return (
    <Screen compact bleedBottom background={g.welcomePage}>
      <View style={styles.topBar}>
        {/* Dec 1 design: a plain Back on the page color, no bar behind it */}
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={styles.back}
        >
          <Icon name="back" size={sizes.icon.large} color={c.brand} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
      </View>

      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Create your account
        </Text>
        <Text style={styles.subtitle}>Take the quiz and save your guidance.</Text>
      </View>

      <Tabs tabs={authTabs} activeKey="create" onChange={(key) => key === 'sign-in' && goToSignIn()} />

      <TextInput
        label="Name"
        placeholder="Your first name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
        autoComplete="given-name"
        textContentType="givenName"
      />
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
        helper="At least 8 characters"
        value={password}
        onChangeText={setPassword}
        isPassword
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="new-password"
        textContentType="newPassword"
      />

      <Checkbox
        label={PRIVACY_LABEL}
        state={agreed ? 'checked' : 'unchecked'}
        onPress={() => setAgreed((value) => !value)}
        linkText="Privacy & Trust"
        onLinkPress={() => setShowPrivacy(true)}
      />

      {errorMessage ? (
        <Text accessibilityLiveRegion="polite" style={styles.formError}>
          {errorMessage}
        </Text>
      ) : null}

      <Button
        label={isSubmitting ? 'Creating account' : 'Create account'}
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
        onPress={goToSignIn}
        accessibilityRole="link"
        accessibilityLabel="Already have an account? Sign in"
        style={styles.link}
      >
        <Text style={styles.linkLabel}>Already have an account? Sign in</Text>
      </Pressable>

      {/* Pinned to the bottom edge, so there's no empty band under it on tall phones */}
      <Image source={footerArt[scheme]} style={[styles.footerArt, { aspectRatio: FOOTER_RATIO[scheme] }]} contentFit="cover" contentPosition="bottom" accessible={false} accessibilityLabel="" />

      <PrivacySheet
        visible={showPrivacy}
        onClose={() => setShowPrivacy(false)}
        onUnderstand={() => {
          setAgreed(true);
          setShowPrivacy(false);
        }}
      />
    </Screen>
  );
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  topBar: {
    marginHorizontal: -space[4],
  },
  back: {
    alignSelf: 'flex-start',
    minHeight: layout.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[4],
  },
  backText: {
    ...type.label,
    color: c.brand,
  },
  header: {
    gap: space[4],
  },
  title: {
    ...type.heading,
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
