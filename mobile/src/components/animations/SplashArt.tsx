import { Image } from 'expo-image';
import { View, useWindowDimensions } from 'react-native';
import Animated, { FadeInUp, useReducedMotion } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { images } from '@/constants/images';
import { motion } from '@/animations/config';

// Centers on the 390 × 844 board, measured from the bottom. Canvas exports include padding.
const cast = [
  ['typeLook', 323, 331, 185, 209, 12],
  ['sparkWow', 177, 351, 205, 231, -8],
  ['cursorWink', 67, 239, 330, 244, -10],
  ['penHappy', 323, 199, 330, 244, 10],
  ['dropCalm', 197, 198, 330, 244, 0],
  ['frameLook', 63, 89, 190, 214, -8],
  ['sparkHappy', 201, 63, 330, 244, 8],
  ['dropThink', 331, 71, 185, 209, -8],
] as const;
export function SplashArt() {
  const { width, height } = useWindowDimensions();
  const s = Math.min(width / 390, (height - 190) / 460);
  const reduced = useReducedMotion();
  return (
    <>
      <Svg width={width} height={height} style={{ position: 'absolute' }}>
        <Defs>
          <LinearGradient id="wash" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="50%" stopColor="white" />
            <Stop offset="100%" stopColor="#E7DBFC" />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#wash)" />
      </Svg>
      <View style={{ position: 'absolute', bottom: 0, left: width / 2 }}>
        {cast.map(([key, x, y, w, h, angle], i) => (
          <Animated.View
            key={key}
            entering={
              reduced
                ? undefined
                : FadeInUp.delay(180 + i * motion.stagger)
                    .springify()
                    .damping(16)
                    .stiffness(180)
                    .mass(0.8)
            }
            style={{ position: 'absolute', left: (x - 195 - w / 2) * s, bottom: (y - h / 2) * s }}
          >
            <Image
              contentFit="contain"
              source={images.characters[key]}
              style={{ width: w * s, height: h * s, transform: [{ rotate: angle + 'deg' }] }}
            />
          </Animated.View>
        ))}
      </View>
    </>
  );
}
