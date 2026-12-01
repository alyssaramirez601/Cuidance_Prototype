import type { ComponentProps } from 'react';
import { Platform, StyleSheet, Text as NativeText } from 'react-native';

// Dec 1 large-text check (Alyssa's iPhone, largest Accessibility size): text grew until words broke
// mid-word ("Alys / sa") and headings ran over each other. Every screen imports Text from here
// instead of react-native, so one place decides how far text may grow:
// - body and labels grow to 1.4x, which covers every standard iPhone text size and the first
//   Accessibility size
// - headings that start at 28 or more grow to 1.2x, since they're already large
// A screen can still pass its own maxFontSizeMultiplier for a tighter spot, like the tab bar.
export const BODY_MAX_SCALE = 1.4;
export const HEADING_MAX_SCALE = 1.2;
// Text inside a small fixed shape (tile names, badges, circle labels, filter pills)
export const SMALL_SHAPE_MAX_SCALE = 1.15;
// Text laid over painted artwork that can't grow with it (the Explore hero)
export const ART_TEXT_MAX_SCALE = 1;
const HEADING_SIZE = 28;

// For checking layouts in the web build, where the phone's text size doesn't apply:
// EXPO_PUBLIC_PREVIEW_FONT_SCALE=1.4 npx expo export -p web. Never set in a real build.
const previewScale = Platform.OS === 'web' ? Number(process.env.EXPO_PUBLIC_PREVIEW_FONT_SCALE ?? 1) || 1 : 1;

// React 19 passes ref as a normal prop, so it travels through {...props}
export function Text(props: ComponentProps<typeof NativeText>) {
  const flat = StyleSheet.flatten(props.style) ?? {};
  const size = typeof flat.fontSize === 'number' ? flat.fontSize : 16;
  const cap = props.maxFontSizeMultiplier ?? (size >= HEADING_SIZE ? HEADING_MAX_SCALE : BODY_MAX_SCALE);

  if (previewScale !== 1) {
    const scale = Math.min(previewScale, cap);
    const scaled = {
      fontSize: size * scale,
      ...(typeof flat.lineHeight === 'number' ? { lineHeight: flat.lineHeight * scale } : null),
    };
    return <NativeText {...props} style={[props.style, scaled]} />;
  }
  return <NativeText {...props} maxFontSizeMultiplier={cap} />;
}
