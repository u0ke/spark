import { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import { View } from 'react-native';
import Animated, { useReducedMotion, ZoomIn, FadeOutUp } from 'react-native-reanimated';
import { images } from '@/constants/images';
import { colors } from '@/constants/colors';
import { motion } from '@/animations/config';

export function CelebrationArt() {
  const reduced = useReducedMotion();
  const [burst, setBurst] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setBurst(false), 500);
    return () => clearTimeout(id);
  }, []);
  return (
    <View
      style={{ height: 226, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
    >
      <Animated.View
        entering={
          reduced
            ? undefined
            : ZoomIn.springify()
                .damping(motion.spring.damping)
                .stiffness(motion.spring.stiffness)
                .mass(motion.spring.mass)
        }
      >
        <Image
          contentFit="contain"
          source={reduced ? images.characters.sparkWow : images.illustrations.celebrationArtwork}
          style={reduced ? { width: 205, height: 231 } : { width: 342, height: 276, marginTop: 46 }}
        />
      </Animated.View>
      {!reduced &&
        burst &&
        Array.from({ length: 12 }, (_, i) => (
          <Animated.View
            key={i}
            exiting={FadeOutUp.duration(140)}
            style={{
              position: 'absolute',
              top: 42 + ((i * 23) % 48),
              left: (24 + i * 4.5 + '%') as `${number}%`,
              width: 5,
              height: i % 3 ? 12 : 6,
              borderRadius: 4,
              backgroundColor: [colors.orange, colors.pink, colors.yellow][i % 3],
              transform: [{ rotate: i * 37 + 'deg' }],
            }}
          />
        ))}
    </View>
  );
}
