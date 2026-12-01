import { StyleSheet, Switch, View } from 'react-native';
import { Text } from '@/components/Text';

import { Icon, type IconName } from '@/components/Icon';
import { colors, layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';

type SettingRowProps = {
  icon: IconName;
  title: string;
  detail?: string;
  value: boolean;
  onChange: () => void;
  // Icon circle color, from the graphic palette (decoration only, the switch carries the meaning)
  tint: string;
};

// One on/off setting with an icon circle and the phone's own switch (Dec 1 blend: Sephora's
// notification settings). Used on Notifications and Privacy
export function SettingRow({ icon, title, detail, value, onChange, tint }: SettingRowProps) {
  const styles = useStyles();
  const c = useColors();
  return (
    <View style={styles.row}>
      <View style={[styles.icon, { backgroundColor: tint }]}>
        <Icon name={icon} size={sizes.icon.medium} color={c.ink} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        {detail ? <Text style={styles.detail}>{detail}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={title}
        accessibilityRole="switch"
        accessibilityState={{ checked: value }}
        // react-native-web drops accessibilityState on switches; aria-checked reaches web screen readers
        aria-checked={value}
        trackColor={{ false: c.borderStrong, true: c.selected }}
        // White thumb in both modes, like iOS. A dark thumb on the gray track disappeared in dark mode
        thumbColor={colors.light.surface}
        ios_backgroundColor={c.borderStrong}
      />
    </View>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    minHeight: layout.minTouchTarget + space[16],
    paddingVertical: space[8],
  },
  icon: {
    width: space[48] - space[8],
    height: space[48] - space[8],
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: space[4],
  },
  title: {
    ...type.label,
    color: c.ink,
  },
  detail: {
    ...type.caption,
    color: c.inkMuted,
  },
}));
