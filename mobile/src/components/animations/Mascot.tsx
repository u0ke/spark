import { Image } from 'expo-image';
import { useIsFocused } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, useWindowDimensions } from 'react-native';
import Animated, {
  cancelAnimation,
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { motion } from '@/animations/config';
import { images } from '@/constants/images';
import { feedback } from '@/components/ui/core';

export function Mascot({
  plain = false,
  loading = false,
  small = false,
}: {
  plain?: boolean;
  loading?: boolean;
  small?: boolean;
}) {
  const reduced = useReducedMotion();
  const focused = useIsFocused();
  const float = useSharedValue(0);
  const scale = useSharedValue(reduced ? 1 : 0.75);
  const { height, width } = useWindowDimensions();
  const ratio = Math.min(1, (width - 48) / 342, Math.max(0.62, height / 844));
  useEffect(() => {
    if (focused && !reduced) {
      scale.value = withSpring(1, motion.spring);
      float.value = withRepeat(withTiming(1, { duration: loading ? 720 : 1800 }), -1, true);
    }
    return () => {
      cancelAnimation(float);
      cancelAnimation(scale);
    };
  }, [float, scale, loading, reduced, focused]);
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: -6 * float.value },
      { rotate: (plain ? -8 : 0) + (loading ? 7 : 2) * float.value + 'deg' },
      { scale: scale.value },
    ],
  }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Bounce Spark"
      onPress={() => {
        feedback();
        if (!reduced) {
          scale.set(0.85);
          scale.set(withSpring(1, { ...motion.spring, velocity: 5 }));
        }
      }}
      style={{
        paddingTop: plain && !small ? 96 * ratio : 0,
        height: small ? 144 : ratio * (plain ? 257 : 288),
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View
        entering={FadeIn.duration(motion.duration.mascot)}
        exiting={FadeOut.duration(150)}
        style={style}
      >
        <Image
          contentFit="contain"
          source={plain ? images.characters.sparkWow : images.illustrations.sparkAndTwinkles}
          style={{
            width: small ? 163 : ratio * (plain ? 205 : 342),
            height: small ? 183 : ratio * (plain ? 231 : 288),
          }}
        />
      </Animated.View>
    </Pressable>
  );
}
