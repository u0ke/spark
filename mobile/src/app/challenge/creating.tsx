import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Mascot } from '@/components/animations/Mascot';
import { Button, Dots, Screen, Space, T } from '@/components/ui/core';
import { useSpark } from '@/context/Spark';
import { generateChallenge } from '@/services/challengeService';
const messages = [
  'Finding your creative spark…',
  'Mixing some colors…',
  'Picking the perfect fonts…',
  'Preparing your challenge…',
];
export default function Creating() {
  const { profile, setPreview } = useSpark();
  const { previous } = useLocalSearchParams<{ previous?: string }>();
  const [phase, setPhase] = useState(0);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % messages.length;
      setPhase(index);
    }, 800);
    let timeout: ReturnType<typeof setTimeout>;
    const delay = new Promise<void>((resolve) => {
      timeout = setTimeout(resolve, 3100);
    });
    Promise.all([
      generateChallenge(
        profile,
        previous === 'seasonal' || previous === 'coffee' ? previous : undefined,
      ),
      delay,
    ])
      .then(([brief]) => {
        if (live) {
          setPreview(brief);
          router.replace('/challenge/preview');
        }
      })
      .catch(() => {
        if (live) {
          clearInterval(interval);
          setError(true);
        }
      });
    return () => {
      live = false;
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [profile, previous, attempt, setPreview]);
  return (
    <Screen gap={24}>
      <Space />
      <Mascot loading={!error} />
      <Animated.View key={phase} entering={FadeIn.duration(200)} exiting={FadeOut.duration(120)}>
        <T accessibilityLiveRegion="polite" center kind="heading">
          {error ? 'Couldn’t prepare your challenge.' : messages[phase]}
        </T>
      </Animated.View>
      {error ? (
        <>
          <Button
            retry
            title="Try again"
            onPress={() => {
              setError(false);
              setPhase(0);
              setAttempt((a) => a + 1);
            }}
          />
          <Button
            soft
            title="Back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          />
        </>
      ) : (
        <Dots active={phase} count={4} />
      )}
      <Space />
    </Screen>
  );
}
