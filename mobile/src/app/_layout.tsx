import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useReducedMotion } from 'react-native-reanimated';
import { SparkProvider } from '@/context/Spark';

import { motion } from '@/animations/config';
import { colors } from '@/constants/colors';
import { fonts } from '@/constants/typography';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts(fonts);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (loaded || error) SplashScreen.hide();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
      <SparkProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            ...motion.stack,
            animation: reduced ? 'none' : 'fade',
            animationDuration: motion.duration.transition,
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen
            name="challenge/resources"
            options={{ presentation: 'modal', animation: reduced ? 'none' : 'slide_from_bottom' }}
          />
          <Stack.Screen
            name="challenge/hint"
            options={{ presentation: 'modal', animation: reduced ? 'none' : 'slide_from_bottom' }}
          />
        </Stack>
      </SparkProvider>
    </GestureHandlerRootView>
  );
}
