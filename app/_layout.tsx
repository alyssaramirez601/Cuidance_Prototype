import { Archivo_400Regular, Archivo_600SemiBold } from '@expo-google-fonts/archivo';
import { Newsreader_400Regular } from '@expo-google-fonts/newsreader';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { AppSplash } from '@/components/AppSplash';
import { LoadingState } from '@/components/LoadingState';
import { NotificationsProvider } from '@/components/NotificationsMenu';
import { StackTabBar } from '@/components/StackTabBar';
import { WebFrame } from '@/components/WebFrame';
import { fontFamily } from '@/constants/tokens';
import { ThemeProvider, useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { useSplash } from '@/hooks/useSplash';
import { firstNameFrom } from '@/lib/auth';

// Signed-in people start on start, which opens the first quiz question. Without this the web picks the first route by file name (dev), while the phone follows the screen order below
export const unstable_settings = { anchor: 'start' };

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}

function RootNavigator() {
  const { c, scheme } = useTheme();
  const { session, isLoading } = useAuth();
  const { showSplash, variant, finishSplash } = useSplash(isLoading, !!session);
  // Registered under the fontFamily names in tokens.ts, so screens never name a font file
  const [fontsLoaded, fontError] = useFonts({
    [fontFamily.display]: Newsreader_400Regular,
    [fontFamily.body]: Archivo_400Regular,
    [fontFamily.bodySemiBold]: Archivo_600SemiBold,
  });

  // If the fonts fail to load the app still opens, with the phone's default font
  if (isLoading || (!fontsLoaded && !fontError)) {
    return (
      <WebFrame>
        <LoadingState label="Loading Cuidance" />
      </WebFrame>
    );
  }

  return (
    <WebFrame>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <NotificationsProvider>
      <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: c.background },
        }}
      >
        {/* Signed-out people can only reach these screens */}
        <Stack.Protected guard={!session}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)/create-account" />
          <Stack.Screen name="(auth)/sign-in" />
          <Stack.Screen name="preview" />
        </Stack.Protected>
        {/* Signed-in people can only reach these screens */}
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="start" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="saved/[id]" />
          <Stack.Screen name="saved/board/[id]" />
          <Stack.Screen name="shop/product/[id]" />
          <Stack.Screen name="shop/collection/[id]" />
          <Stack.Screen name="profile/attributes" />
          <Stack.Screen name="profile/history" />
          <Stack.Screen name="profile/products" />
          <Stack.Screen name="profile/privacy" />
          <Stack.Screen name="profile/notifications" />
          <Stack.Screen name="profile/account" />
          <Stack.Screen name="profile/appearance" />
          <Stack.Screen name="profile/help" />
          <Stack.Screen name="search" />
          <Stack.Screen name="explore/department/[id]" />
          <Stack.Screen name="explore/products" />
          <Stack.Screen name="explore/product/[id]" />
          <Stack.Screen name="explore/ingredients" />
          <Stack.Screen name="explore/ingredient/[name]" />
          <Stack.Screen name="explore/education" />
          <Stack.Screen name="explore/article/[id]" />
          <Stack.Screen name="explore/scan" />
          <Stack.Screen name="explore/barcode/[code]" />
          <Stack.Screen name="explore/add-product" />
          <Stack.Screen name="proof" />
          <Stack.Screen name="dev" />
          <Stack.Screen name="quiz/[questionId]" />
          <Stack.Screen name="quiz/result" />
        </Stack.Protected>
      </Stack>
      </View>
      {session ? <StackTabBar /> : null}
      </NotificationsProvider>
      {showSplash ? (
        <AppSplash variant={variant} firstName={firstNameFrom(session?.user.user_metadata)} onDone={finishSplash} />
      ) : null}
    </WebFrame>
  );
}
