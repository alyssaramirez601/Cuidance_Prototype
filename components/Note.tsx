import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Icon } from '@/components/Icon';
import { layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';

type NoteProps = {
  text: string;
};

// A calm supporting note in Warm Care, like "Pick as many as you like" on the quiz.
// CuiNote in the Week 8 component kit. Not in docs/design-system/components.md yet, so Esme should add it
export function Note({ text }: NoteProps) {
  const styles = useStyles();
  const c = useColors();
  return (
    <View style={styles.note}>
      <Icon name="info" size={sizes.icon.large} color={c.ink} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[12],
    padding: layout.insideComponent,
    borderRadius: radius.medium,
    backgroundColor: c.surfaceWarm,
  },
  // Body size (Dec 1 audit): quiz and partner notes were 13 pt, hard to read on a phone
  text: {
    ...type.body,
    flex: 1,
    color: c.ink,
  },
}));
