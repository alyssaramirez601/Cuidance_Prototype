import { Image, type ImageSource } from 'expo-image';
import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { useNotificationsMenu } from '@/components/NotificationsMenu';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { LoadError } from '@/components/LoadError';
import { LoadingState } from '@/components/LoadingState';
import { Appear } from '@/components/Appear';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { layout, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { profileArt, profileCopy } from '@/data/profileCopy';
import { useAuth } from '@/hooks/useAuth';
import { useProfileData, type ProfileData } from '@/hooks/useProfileData';
import { firstNameFrom, signOut } from '@/lib/auth';
import { answerTagsByArea } from '@/lib/quizFlow';


// Prototype screen 20. Each row opens its own page in app/profile/
export default function ProfileScreen() {
  const { session } = useAuth();
  if (!session) {
    return <LoadingState label={profileCopy.loading} />;
  }
  return (
    <ProfileContent
      userId={session.user.id}
      email={session.user.email ?? ''}
      fallbackName={firstNameFrom(session.user.user_metadata)}
    />
  );
}

function ProfileContent({ userId, email, fallbackName }: { userId: string; email: string; fallbackName: string }) {
  const styles = useStyles();
  const { open: openNotifications } = useNotificationsMenu();
  const router = useRouter();
  const { state, retry } = useProfileData(userId);
  const c = useColors();
  const { g } = useTheme();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');

  async function handleSignOut() {
    setSignOutError('');
    setIsSigningOut(true);
    const result = await signOut();
    setIsSigningOut(false);
    if (!result.ok) setSignOutError(result.message);
  }

  if (state.status === 'loading') {
    return <LoadingState label={profileCopy.loading} />;
  }

  const name = state.status === 'ready' ? state.data.profile.displayName || fallbackName : fallbackName;
  // Circles for the guidance itself, rows for everything else (Dec 1 audit)
  const grid: { label: string; art: ImageSource; to: Href }[] = [
    { label: profileCopy.grid.results, art: profileArt.banner, to: '/quiz/result' },
    { label: profileCopy.grid.attributes, art: profileArt.attributes, to: '/profile/attributes' },
    { label: profileCopy.grid.history, art: profileArt.history, to: '/profile/history' },
  ];
  const groups: { title: string; rows: { label: string; to: Href }[] }[] = [
    {
      title: profileCopy.groups.activity,
      rows: [
        { label: profileCopy.grid.lists, to: '/saved' },
        { label: profileCopy.rows.products, to: '/profile/products' },
      ],
    },
    {
      title: profileCopy.groups.privacy,
      rows: [
        { label: profileCopy.rows.privacy, to: '/profile/privacy' },
        { label: profileCopy.rows.notifications, to: '/profile/notifications' },
        { label: profileCopy.moreRows.appearance, to: '/profile/appearance' },
      ],
    },
    {
      title: profileCopy.groups.account,
      rows: [
        { label: profileCopy.rows.account, to: '/profile/account' },
        { label: profileCopy.moreRows.help, to: '/profile/help' },
      ],
    },
  ];

  return (
    <Screen>
      <View style={styles.topBar}>
        <Text style={styles.topTitle} accessibilityRole="header">
          {profileCopy.title}
        </Text>
        <Pressable onPress={openNotifications} accessibilityRole="button" accessibilityLabel={profileCopy.grid.notifications} style={styles.topIcon}>
          <Icon name="bell" size={sizes.icon.large} color={c.brand} />
        </Pressable>
      </View>

      <Appear style={styles.hello}>
        <Text style={styles.helloText}>{profileCopy.hello(firstNameOnly(name))}</Text>
        {/* Long emails can break after the @ or a dot instead of in the middle of a word */}
        <Text style={styles.personEmail}>{email.replace(/([@.])/g, '$1\u200B')}</Text>
        <Pressable onPress={() => router.push('/profile/account')} accessibilityRole="button" accessibilityLabel="Edit account" style={styles.editLink}>
          <Text style={styles.link}>{profileCopy.edit}</Text>
        </Pressable>
      </Appear>

      {state.status === 'error' ? (
        <LoadError message={state.message} onRetry={retry} />
      ) : (
        <>
          <SectionHeader title={profileCopy.groups.care} />
          <Appear order={1} style={styles.grid}>
            {grid.map((item) => (
              <Pressable key={item.label} onPress={() => router.push(item.to)} accessibilityRole="button" accessibilityLabel={item.label} style={styles.gridItem}>
                <View style={[styles.gridCircle, { boxShadow: g.shadowLift }]}>
                  <Image source={item.art} style={styles.gridArt} contentFit="cover" accessible={false} accessibilityLabel="" />
                </View>
                <Text style={styles.gridLabel}>{item.label}</Text>
              </Pressable>
            ))}
          </Appear>
          <PreferencesCard data={state.data} />
          {groups.map((group) => (
            <View key={group.title} style={styles.rows}>
              <SectionHeader title={group.title} />
              {group.rows.map((row) => (
                <ListRow key={row.label} label={row.label} onPress={() => router.push(row.to)} />
              ))}
            </View>
          ))}
        </>
      )}

      <View style={styles.signOut}>
        {signOutError ? (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            {signOutError}
          </Text>
        ) : null}
        <Button
          label={isSigningOut ? profileCopy.signingOut : profileCopy.signOut}
          style="secondary"
          loading={isSigningOut}
          onPress={handleSignOut}
        />
      </View>
    </Screen>
  );
}

// Sephora's Beauty Preferences card (Dec 1 blend): how many care areas have details, with a bar
function PreferencesCard({ data }: { data: ProfileData }) {
  const styles = useStyles();
  const { g } = useTheme();
  const router = useRouter();
  const total = 4;
  const done = Math.min(answerTagsByArea(data.answers).filter((grp) => grp.area !== 'products').length, total);
  return (
    <Pressable
      onPress={() => router.push('/profile/attributes')}
      accessibilityRole="button"
      accessibilityLabel={`${profileCopy.prefsTitle}, ${profileCopy.prefsCount(done, total)}`}
      style={[styles.prefs, { boxShadow: g.shadowPaper }]}
    >
      <View style={styles.cardHead}>
        <Text style={styles.cardTitle}>{profileCopy.prefsTitle}</Text>
        <Text style={styles.prefsCount}>{profileCopy.prefsCount(done, total)}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${(done / total) * 100}%` }]} />
      </View>
      <Text style={styles.meta}>{done >= total ? profileCopy.prefsDone : profileCopy.prefsBody}</Text>
    </Pressable>
  );
}

function firstNameOnly(name: string): string {
  return name.trim().split(/\s+/)[0] ?? '';
}

const useStyles = makeStyles((c, g) => StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -space[16],
  },
  topTitle: {
    ...type.label,
    color: c.ink,
  },
  topIcon: {
    position: 'absolute',
    right: -space[12],
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hello: {
    alignItems: 'center',
    gap: space[4],
  },
  helloText: {
    ...type.heading,
    color: c.brand,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: space[16],
  },
  gridItem: {
    width: '33.33%',
    alignItems: 'center',
    gap: space[8],
  },
  gridCircle: {
    width: space[48] + space[24],
    height: space[48] + space[24],
    borderRadius: radius.pill,
    overflow: 'hidden',
    backgroundColor: c.surfaceWarm,
  },
  gridArt: {
    width: '100%',
    height: '100%',
  },
  gridLabel: {
    ...type.caption,
    fontWeight: '600',
    textAlign: 'center',
    color: c.ink,
  },
  prefs: {
    gap: space[8],
    padding: layout.insideComponent,
    borderRadius: radius.medium + space[4],
    backgroundColor: c.surfaceWarm,
  },
  prefsCount: {
    ...type.caption,
    fontWeight: '600',
    color: c.highlight,
  },
  track: {
    height: space[8],
    borderRadius: radius.pill,
    backgroundColor: c.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: c.brand,
  },
  card: {
    gap: space[12],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surface,
    boxShadow: g.shadowLift,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
  },
  personIcon: {
    width: space[48],
    height: space[48],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.surfaceWarm,
  },
  personText: {
    flex: 1,
    gap: space[4],
  },
  personName: {
    ...type.label,
    color: c.ink,
  },
  personEmail: {
    ...type.caption,
    color: c.inkMuted,
  },
  editLink: {
    minHeight: layout.minTouchTarget,
    minWidth: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  link: {
    ...type.label,
    color: c.accent,
  },
  cardHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: space[8],
  },
  cardTitle: {
    ...type.title,
    color: c.ink,
  },
  meta: {
    ...type.caption,
    color: c.inkMuted,
  },
  body: {
    ...type.body,
    color: c.inkMuted,
  },
  group: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[12],
    paddingTop: space[12],
    borderTopWidth: stroke.default,
    borderTopColor: c.border,
  },
  groupPressed: {
    backgroundColor: c.background,
  },
  // Big enough to read as the area's picture, with the tags beside it
  areaArt: {
    width: space[48] + space[24],
    height: space[48] + space[32],
  },
  groupBody: {
    flex: 1,
    gap: space[8],
  },
  groupHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[8],
  },
  groupTitle: {
    ...type.label,
    color: c.ink,
    flex: 1,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[8],
  },
  rows: {
    gap: space[8],
  },
  signOut: {
    gap: space[12],
    marginTop: space[8],
  },
  error: {
    ...type.body,
    color: c.error,
  },
}));
