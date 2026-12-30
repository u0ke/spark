import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useReducedMotion, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SplashArt } from '@/components/animations/SplashArt';
import { useSpark } from '@/context/Spark';
import { Mascot } from '@/components/animations/Mascot';
import { Dots, Screen, Space, T, entrance } from '@/components/ui/core';

export default function Splash() {
  const inset = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const { saved, ready } = useSpark();
  const [intro, setIntro] = useState(false);
  useEffect(() => {
    if (!ready) return;
    if (saved.user) {
      const redirect = setTimeout(
        () => router.replace(saved.active ? '/challenge/workspace' : '/home'),
        reduced ? 100 : 1150,
      );
      return () => clearTimeout(redirect);
    }
    const beat = setTimeout(() => setIntro(true), reduced ? 600 : 1600);
    const next = setTimeout(() => router.replace('/meet'), reduced ? 1000 : 2750);
    return () => {
      clearTimeout(beat);
      clearTimeout(next);
    };
  }, [reduced, ready, saved]);
  if (intro)
    return (
      <Screen>
        <Space />
        <Mascot />
        <T center kind="display" style={{ marginTop: 16 }}>
          Spark
        </T>
        <Space />
        <Dots active={0} />
      </Screen>
    );
  return (
    <View style={{ flex: 1, backgroundColor: 'white', overflow: 'hidden' }}>
      <SplashArt />
      <Animated.View
        entering={entrance()}
        style={{ paddingTop: Math.max(inset.top, 40) + 28, paddingHorizontal: 12, gap: 8 }}
      >
        <Animated.View
          entering={reduced ? undefined : ZoomIn.springify().damping(16)}
          style={{ alignSelf: 'flex-start' }}
        >
          <T
            style={{
              fontFamily: 'Inter_800ExtraBold',
              fontSize: 64,
              lineHeight: 68,
              letterSpacing: -3.6,
            }}
          >
            Spark
          </T>
        </Animated.View>
        <T style={{ maxWidth: 266, lineHeight: 23 }}>
          Small challenges that make you a better designer.
        </T>
      </Animated.View>
    </View>
  );
}
