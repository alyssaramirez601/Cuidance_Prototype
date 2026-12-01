import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { Icon } from '@/components/Icon';
import { layout, radius, sizes, space, type } from '@/constants/tokens';
import { makeStyles, useColors } from '@/hooks/useTheme';

type SheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

// The one bottom sheet for the app (CLAUDE.md: Privacy & Trust, Save confirmation, Routine detail, and result details).
// Not in the Figma design system yet, so Esme should add it there
export function Sheet({ visible, title, onClose, children }: SheetProps) {
  const styles = useStyles();
  const c = useColors();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        {/* Tapping the dimmed area also closes it, for people who reach for outside the sheet */}
        <Pressable style={styles.dismissArea} onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" />
        <View style={styles.sheet} accessibilityViewIsModal>
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" style={styles.close}>
              <Icon name="close" size={sizes.icon.large} color={c.ink} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.body}>{children}</ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: c.scrim,
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    maxHeight: '85%',
    borderTopLeftRadius: radius.medium,
    borderTopRightRadius: radius.medium,
    backgroundColor: c.background,
    paddingBottom: space[32],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space[12],
    paddingTop: space[24],
    paddingHorizontal: layout.screenEdge,
  },
  title: {
    ...type.title,
    flex: 1,
    color: c.ink,
  },
  close: {
    minWidth: layout.minTouchTarget,
    minHeight: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: c.surface,
  },
  body: {
    gap: space[16],
    paddingTop: space[16],
    paddingHorizontal: layout.screenEdge,
  },
}));
