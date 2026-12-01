import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Icon, type IconName } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { Screen } from '@/components/Screen';
import { layout, radius, sizes, space, stroke, type } from '@/constants/tokens';
import { type AppearancePreference, makeStyles, useColors, useTheme } from '@/hooks/useTheme';
import { accountCopy } from '@/data/profileCopy';

const APPEARANCE: { value: AppearancePreference; label: string; icon: IconName }[] = [
  { value: 'system', label: accountCopy.appearanceSystem, icon: 'phone' },
  { value: 'light', label: accountCopy.appearanceLight, icon: 'sun' },
  { value: 'dark', label: accountCopy.appearanceDark, icon: 'moon' },
];

// Its own page since Dec 1 (Alyssa): Profile's Appearance and Account settings rows used to open the same page.
// The choice saves right away on this device, so there's no save button. Nothing to load, so no loading state
export default function AppearanceScreen() {
  const styles = useStyles();
  const c = useColors();
  const { preference, setPreference } = useTheme();
  return (
    <Screen>
      <PageHeader title={accountCopy.appearanceTitle} intro={accountCopy.appearanceIntro} />
      <View style={styles.modes} accessibilityRole="radiogroup">
        {APPEARANCE.map((option) => {
          const on = preference === option.value;
          return (
            <Pressable
              key={option.value}
              onPress={() => setPreference(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              aria-checked={on}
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
    </Screen>
  );
}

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
    paddingVertical: space[24],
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
  detail: {
    ...type.caption,
    color: c.inkMuted,
  },
}));
