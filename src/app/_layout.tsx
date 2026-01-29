import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/lib/useColorScheme';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { useEffect, useState } from 'react';
import { useAjoStore } from '@/lib/store';

export const unstable_settings = {
  initialRouteName: 'onboarding',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

// Custom dark theme for the app
const AjoDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#0A0F1C',
    card: '#1A1F2E',
    primary: '#10B981',
  },
};

function useProtectedRoute() {
  const router = useRouter();
  const segments = useSegments();
  const hasCompletedOnboarding = useAjoStore((s) => s.hasCompletedOnboarding);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Small delay to ensure store is hydrated from AsyncStorage
    const timer = setTimeout(() => {
      setIsReady(true);
      SplashScreen.hideAsync();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const inAuthGroup = segments[0] === 'onboarding' || segments[0] === 'setup-profile';

    if (!hasCompletedOnboarding && !inAuthGroup) {
      // User hasn't completed onboarding, redirect to onboarding
      router.replace('/onboarding');
    } else if (hasCompletedOnboarding && inAuthGroup) {
      // User has completed onboarding but is on auth screen, redirect to home
      router.replace('/(tabs)');
    }
  }, [hasCompletedOnboarding, segments, isReady]);

  return isReady;
}

function RootLayoutNav() {
  const isReady = useProtectedRoute();

  if (!isReady) {
    return null;
  }

  return (
    <ThemeProvider value={AjoDarkTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0A0F1C' },
        }}
      >
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="setup-profile" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="group/[id]"
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="create-group"
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <KeyboardProvider>
          <StatusBar style="light" />
          <RootLayoutNav />
        </KeyboardProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
