import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Icon } from '@/components/Icon';
import { radius, sizes, space, stroke, type } from '@/constants/tokens';
import { type Palette, makeStyles, useColors } from '@/hooks/useTheme';

export type CheckboxState = 'unchecked' | 'checked' | 'error' | 'disabled';

type CheckboxProps = {
  label: string;
  onPress: () => void;
  state?: CheckboxState;
  // Shown under the label in the error state
  error?: string;
  // A tappable link inside the label, like "Privacy & Trust". The label must contain linkText
  linkText?: string;
  onLinkPress?: () => void;
};

const boxLooks = (c: Palette) => ({
  unchecked: { fill: c.surface, border: c.borderStrong, borderWidth: stroke.default },
  checked: { fill: c.accent, border: c.accent, borderWidth: stroke.default },
  error: { fill: c.surface, border: c.error, borderWidth: stroke.strong },
  disabled: { fill: c.disabledSurface, border: c.disabledInk, borderWidth: stroke.default },
} as const);

export function Checkbox({ label, onPress, state = 'unchecked', error, linkText, onLinkPress }: CheckboxProps) {
  const styles = useStyles();
  const c = useColors();
  const look = boxLooks(c)[state];
  const isDisabled = state === 'disabled';

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: state === 'checked', disabled: isDisabled }}
      aria-checked={state === 'checked'}
      style={styles.row}
    >
      <View style={[styles.box, { backgroundColor: look.fill, borderColor: look.border, borderWidth: look.borderWidth }]}>
        {state === 'checked' ? <Icon name="check" size={sizes.icon.small} color={c.onAccent} /> : null}
      </View>
      <View style={styles.textColumn}>
        <Text style={[styles.label, { color: isDisabled ? c.disabledInk : c.ink }]}>
          {renderLabel(styles.link, label, linkText, onLinkPress)}
        </Text>
        {state === 'error' && error ? (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

function renderLabel(linkStyle: object, label: string, linkText?: string, onLinkPress?: () => void) {
  const start = linkText ? label.indexOf(linkText) : -1;
  if (!linkText || !onLinkPress || start === -1) {
    return label;
  }
  return (
    <>
      {label.slice(0, start)}
      <Text onPress={onLinkPress} accessibilityRole="link" style={linkStyle}>
        {linkText}
      </Text>
      {label.slice(start + linkText.length)}
    </>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  link: {
    color: c.accent,
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    gap: space[12],
  },
  box: {
    width: sizes.checkboxBox,
    height: sizes.checkboxBox,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.small,
  },
  textColumn: {
    flex: 1,
    gap: space[4],
  },
  label: {
    ...type.body,
  },
  error: {
    ...type.caption,
    color: c.error,
  },
}));
