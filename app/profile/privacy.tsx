import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Button } from '@/components/Button';
import { Image } from 'expo-image';

import { Icon } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { LoadingState } from '@/components/LoadingState';
import { PrivacySheet } from '@/components/PrivacySheet';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { SettingRow } from '@/components/SettingRow';
import { Toast } from '@/components/Toast';
import { layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { privacyCopy, profileArt, profileCopy } from '@/data/profileCopy';
import { useAuth } from '@/hooks/useAuth';
import { useDeviceSettings } from '@/hooks/useDeviceSettings';

// Prototype screen 23
export default function PrivacyScreen() {
  const { session } = useAuth();
  if (!session) return <LoadingState label={profileCopy.loading} />;
  return <PrivacyContent userId={session.user.id} />;
}

function PrivacyContent({ userId }: { userId: string }) {
  const styles = useStyles();
  const c = useColors();
  const { g } = useTheme();
  const { values, toggle, persist, save } = useDeviceSettings('privacy', userId);
  const [sheetOpen, setSheetOpen] = useState(false);

  if (!values) return <LoadingState label={profileCopy.loading} />;

  return (
    <Screen
      footer={
        <>
          {save.status === 'saved' ? <Toast type="success" message={privacyCopy.saved} /> : null}
          {save.status === 'error' ? <Toast type="error" message={save.message} /> : null}
          <Button label={privacyCopy.review} loading={save.status === 'saving'} onPress={persist} />
        </>
      }
    >
      <PageHeader title={privacyCopy.title} />
      {/* Dec 1 blend: a calm banner up top that says what Cuidance does with answers */}
      <View style={[styles.banner, { boxShadow: g.shadowPaper }]}>
        <View style={styles.bannerIcon}>
          <Icon name="shield" size={sizes.icon.large} color={c.brand} />
        </View>
        <Text style={styles.bannerText}>{privacyCopy.intro}</Text>
        <Image source={profileArt.privacy} style={styles.bannerArt} contentFit="contain" accessible={false} accessibilityLabel="" />
      </View>

      <View style={[styles.card, { boxShadow: g.shadowLift }]}>
        {privacyCopy.toggles.map((label, index) => (
          <SettingRow
            key={label}
            icon={(['quiz', 'partners', 'bell'] as const)[index] ?? 'shield'}
            tint={[g.green, g.clay, g.waveBlue][index % 3]}
            title={label}
            detail={privacyCopy.details[index]}
            value={Boolean(values[index])}
            onChange={() => toggle(index)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle} accessibilityRole="header">
        {privacyCopy.trustTitle}
      </Text>
      <ListRow label={privacyCopy.privacyPolicy} onPress={() => setSheetOpen(true)} />

      <PrivacySheet visible={sheetOpen} onClose={() => setSheetOpen(false)} onUnderstand={() => setSheetOpen(false)} />
    </Screen>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    padding: space[16],
    borderRadius: radius.medium,
    borderBottomRightRadius: space[48],
    overflow: 'hidden',
    backgroundColor: c.successSurface,
  },
  bannerIcon: {
    width: space[48],
    height: space[48],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.surface,
  },
  bannerText: {
    ...type.caption,
    flex: 1,
    color: c.ink,
  },
  bannerArt: {
    width: space[48] + space[16],
    height: space[48] + space[16],
  },
  card: {
    paddingHorizontal: layout.insideComponent,
    paddingVertical: space[8],
    borderRadius: radius.medium,
    backgroundColor: c.surface,
  },
  sectionTitle: {
    ...type.title,
    color: c.ink,
  },
}));
