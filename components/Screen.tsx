import type { ReactNode, RefObject } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { usePathname } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { tabFor } from '@/components/StackTabBar';

import { layout, space, stroke } from '@/constants/tokens';
import { makeStyles } from '@/hooks/useTheme';

type ScreenProps = {
  children: ReactNode;
  centered?: boolean;
  // Pinned under the scrolling content, so actions like Next question are always in reach
  footer?: ReactNode;
  // Tighter spacing for screens meant to fit in one view, like quiz questions
  compact?: boolean;
  // The line above the footer. The quiz hi-fi has none
  footerDivider?: boolean;
  // Replaces the page color. Only the Welcome screen uses it, for Grounded Green in dark mode
  background?: string;
  // For pages that jump to a section, like the product page's section tabs
  scrollRef?: RefObject<ScrollViewInstance | null>;
  // Lets art pinned at the bottom run under the phone's home bar instead of stopping above it
  // (Sign in, Create account and the preview end, Dec 1). The pinned art keeps text clear of it
  bleedBottom?: boolean;
};

export function Screen({ children, centered = false, footer, compact = false, footerDivider = true, background, scrollRef, bleedBottom = false }: ScreenProps) {
  const styles = useStyles();
  // The tab bar under pages like the result already keeps clear of the home bar, so a second bottom
  // inset here would leave an empty strip above it (Dec 1)
  const tabBarBelow = tabFor(usePathname()) !== null;
  return (
    <SafeAreaView edges={bleedBottom || tabBarBelow ? ['top', 'left', 'right'] : undefined} style={[styles.safe, background ? { backgroundColor: background } : null]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[styles.content, compact && styles.compact, centered && styles.centered]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
        {footer ? <View style={[styles.footer, !footerDivider && styles.footerNoDivider]}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  footerNoDivider: {
    borderTopWidth: 0,
  },
  safe: {
    flex: 1,
    backgroundColor: c.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: layout.screenEdge,
    paddingVertical: space[24],
    gap: space[16],
  },
  compact: {
    paddingVertical: space[8],
    gap: space[8],
  },
  centered: {
    justifyContent: 'center',
  },
  footer: {
    gap: space[8],
    paddingHorizontal: layout.screenEdge,
    paddingVertical: space[8],
    borderTopWidth: stroke.default,
    borderTopColor: c.border,
    backgroundColor: c.background,
  },
}));
