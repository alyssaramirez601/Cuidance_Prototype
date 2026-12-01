import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { LoadError } from '@/components/LoadError';
import { LoadingState } from '@/components/LoadingState';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { TextInput } from '@/components/TextInput';
import { Toast } from '@/components/Toast';
import { layout, letterSpacing, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { type AppearancePreference, makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { accountCopy, profileArt, profileCopy } from '@/data/profileCopy';
import { useAuth } from '@/hooks/useAuth';
import { useProfileData } from '@/hooks/useProfileData';
import { sendPasswordReset, updateDisplayName } from '@/lib/profile';

type Notice = { type: 'success' | 'error'; message: string } | null;

// Prototype screen 25. Email stays read-only for now: changing it needs a confirmation email flow
export default function AccountScreen() {
  const { session } = useAuth();
  if (!session) return <LoadingState label={profileCopy.loading} />;
  return <AccountContent userId={session.user.id} email={session.user.email ?? ''} />;
}

function AccountContent({ userId, email }: { userId: string; email: string }) {
  const styles = useStyles();
  const c = useColors();
  const { preference, setPreference } = useTheme();
  const { state, retry } = useProfileData(userId);
  // null until the person types, so the field shows the saved name without copying it into state
  const [typed, setTyped] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const savedName = state.status === 'ready' ? state.data.profile.displayName : '';

  const name = typed ?? savedName;

  if (state.status === 'loading') return <LoadingState label={profileCopy.loading} />;

  const nameError = name.trim() ? '' : accountCopy.nameRequired;
  const canSave = !nameError && name.trim() !== savedName;

  async function saveName() {
    setNotice(null);
    setIsSaving(true);
    const result = await updateDisplayName(userId, name);
    setIsSaving(false);
    setNotice(result.ok ? { type: 'success', message: accountCopy.saved } : { type: 'error', message: result.message });
    if (result.ok) {
      setTyped(null);
      retry();
    }
  }

  async function resetPassword() {
    setNotice(null);
    setIsSending(true);
    const result = await sendPasswordReset(email);
    setIsSending(false);
    setNotice(result.ok ? { type: 'success', message: accountCopy.resetSent } : { type: 'error', message: result.message });
  }

  return (
    <Screen
      footer={
        <>
          {notice ? <Toast type={notice.type} message={notice.message} /> : null}
          <Button
            label={accountCopy.save}
            state={canSave ? undefined : 'disabled'}
            loading={isSaving}
            onPress={saveName}
          />
        </>
      }
    >
      <PageHeader title={accountCopy.title} art={profileArt.account} />

      {state.status === 'error' ? (
        <LoadError message={state.message} onRetry={retry} />
      ) : (
        <>
          <View style={styles.section}>
            <Text style={styles.eyebrow} accessibilityRole="header">
              {accountCopy.infoTitle}
            </Text>
            <TextInput
              label={accountCopy.name}
              value={name}
              onChangeText={setTyped}
              error={nameError}
              autoComplete="name"
              textContentType="name"
            />
            <TextInput label={accountCopy.email} value={email} state="disabled" />
          </View>

          <View style={styles.section}>
            <Text style={styles.eyebrow} accessibilityRole="header">
              {accountCopy.appearanceTitle}
            </Text>
            {/* Dec 1 blend: three big buttons with an icon each, instead of small chips */}
            <View style={styles.modes} accessibilityRole="radiogroup">
              {APPEARANCE.map((option) => {
                const on = preference === option.value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => setPreference(option.value)}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: on }}
                    accessibilityLabel={option.label}
                    style={[styles.mode, on && styles.modeOn]}
                  >
                    <Icon name={option.icon} size={sizes.icon.large} color={on ? c.selected : c.ink} />
                    <Text style={[styles.modeLabel, on && styles.modeLabelOn]}>{option.label}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.detail}>{accountCopy.appearanceDetail}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.eyebrow} accessibilityRole="header">
              {accountCopy.securityTitle}
            </Text>
            <ListRow label={isSending ? `${accountCopy.changePassword}…` : accountCopy.changePassword} onPress={resetPassword} />
          </View>

          <View style={styles.section}>
            <Text style={styles.eyebrow} accessibilityRole="header">
              {accountCopy.actionsTitle}
            </Text>
            {/* Deleting needs a server step that isn't built yet, so the button shows where it will live */}
            <Button label={accountCopy.deleteAccount} style="secondary" state="disabled" onPress={() => {}} />
            <Text style={styles.detail}>{accountCopy.deleteDetail}</Text>
          </View>
        </>
      )}
    </Screen>
  );
}

const APPEARANCE: { value: AppearancePreference; label: string; icon: IconName }[] = [
  { value: 'system', label: accountCopy.appearanceSystem, icon: 'phone' },
  { value: 'light', label: accountCopy.appearanceLight, icon: 'sun' },
  { value: 'dark', label: accountCopy.appearanceDark, icon: 'moon' },
];

const useStyles = makeStyles((c) => StyleSheet.create({
  modes: {
    flexDirection: 'row',
    gap: space[8],
  },
  mode: {
    flex: 1,
    alignItems: 'center',
    gap: space[8],
    minHeight: layout.minTouchTarget,
    paddingVertical: space[16],
    paddingHorizontal: space[8],
    borderRadius: radius.medium,
    borderWidth: stroke.default,
    borderColor: c.border,
    backgroundColor: c.surface,
  },
  modeOn: {
    borderWidth: stroke.strong,
    borderColor: c.selected,
    backgroundColor: c.selectedSurface,
  },
  modeLabel: {
    ...type.caption,
    color: c.ink,
    textAlign: 'center',
  },
  modeLabelOn: {
    color: c.selected,
    fontWeight: '600',
  },
  section: {
    gap: space[12],
  },
  eyebrow: {
    ...type.caption,
    fontFamily: type.label.fontFamily,
    color: c.highlight,
    textTransform: 'uppercase',
    letterSpacing: letterSpacing.eyebrow,
  },
  detail: {
    ...type.caption,
    color: c.inkMuted,
  },
}));
