import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { ListRow } from '@/components/ListRow';
import { LoadError } from '@/components/LoadError';
import { LoadingState } from '@/components/LoadingState';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { Sheet } from '@/components/Sheet';
import { TextInput } from '@/components/TextInput';
import { Toast } from '@/components/Toast';
import { letterSpacing, space, type } from '@/constants/tokens';
import { makeStyles } from '@/hooks/useTheme';
import { accountCopy, profileArt, profileCopy } from '@/data/profileCopy';
import { useAuth } from '@/hooks/useAuth';
import { useProfileData } from '@/hooks/useProfileData';
import { deleteAccount } from '@/lib/auth';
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
  const { state, retry } = useProfileData(userId);
  // null until the person types, so the field shows the saved name without copying it into state
  const [typed, setTyped] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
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

  // Signing out after the delete sends the auth gate back to Welcome, so success needs no screen of its own
  async function confirmDeleteAccount() {
    setDeleteError('');
    setIsDeleting(true);
    const result = await deleteAccount();
    setIsDeleting(false);
    if (!result.ok) setDeleteError(result.message);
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
            <TextInput label={accountCopy.email} value={email} readOnly />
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
            <Button label={accountCopy.deleteAccount} style="secondary" onPress={() => setConfirmDelete(true)} />
            <Text style={styles.detail}>{accountCopy.deleteDetail}</Text>
          </View>
          <Sheet visible={confirmDelete} title={accountCopy.deleteTitle} onClose={() => setConfirmDelete(false)}>
            <View style={styles.section}>
              <Text style={styles.body}>{accountCopy.deleteBody}</Text>
              {deleteError ? <Toast type="error" message={deleteError} /> : null}
              <Button
                label={isDeleting ? accountCopy.deleting : accountCopy.deleteConfirm}
                loading={isDeleting}
                onPress={confirmDeleteAccount}
              />
              <Button label={accountCopy.deleteCancel} style="secondary" onPress={() => setConfirmDelete(false)} />
            </View>
          </Sheet>
        </>
      )}
    </Screen>
  );
}


const useStyles = makeStyles((c) => StyleSheet.create({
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
  body: {
    ...type.body,
    color: c.ink,
  },
}));
