import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { LoadingState } from '@/components/LoadingState';
import type { IconName } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { SettingRow } from '@/components/SettingRow';
import { Toast } from '@/components/Toast';
import { layout, radius, space, type } from '@/constants/tokens';
import { makeStyles, useTheme } from '@/hooks/useTheme';
import { notificationsCopy, profileArt, profileCopy } from '@/data/profileCopy';
import { useAuth } from '@/hooks/useAuth';
import { useDeviceSettings } from '@/hooks/useDeviceSettings';

// Guidance updates, saved reminders, partner highlights, email
const ICONS: IconName[] = ['book', 'saved', 'partners', 'bell'];

// Prototype screen 24. Nothing sends notifications in the beta yet; this records the choice
export default function NotificationsScreen() {
  const { session } = useAuth();
  if (!session) return <LoadingState label={profileCopy.loading} />;
  return <NotificationsContent userId={session.user.id} />;
}

function NotificationsContent({ userId }: { userId: string }) {
  const styles = useStyles();
  const { g } = useTheme();
  const { values, toggle, persist, save } = useDeviceSettings('notifications', userId);

  if (!values) return <LoadingState label={profileCopy.loading} />;

  return (
    <Screen
      footer={
        <>
          {save.status === 'saved' ? <Toast type="success" message={notificationsCopy.saved} /> : null}
          {save.status === 'error' ? <Toast type="error" message={save.message} /> : null}
          <Button label={notificationsCopy.save} loading={save.status === 'saving'} onPress={persist} />
        </>
      }
    >
      <PageHeader title={notificationsCopy.title} intro={notificationsCopy.intro} art={profileArt.notifications} />

      <View style={[styles.card, { boxShadow: g.shadowLift }]}>
        {notificationsCopy.toggles.map((item, index) => (
          <SettingRow
            key={item.title}
            icon={ICONS[index] ?? 'bell'}
            tint={[g.green, g.clay, g.waveBlue, g.olive][index % 4]}
            title={item.title}
            detail={item.detail}
            value={Boolean(values[index])}
            onChange={() => toggle(index)}
          />
        ))}
      </View>

      <Text style={styles.note}>{notificationsCopy.note}</Text>
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  card: {
    paddingHorizontal: layout.insideComponent,
    paddingVertical: space[8],
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  note: {
    ...type.caption,
    color: c.inkMuted,
  },
}));
