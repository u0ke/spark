import { View } from 'react-native';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { colors as c } from '@/constants/colors';
import { motion } from '@/animations/config';
export function Check({
  checked,
  round = false,
  task = false,
}: {
  checked: boolean;
  round?: boolean;
  task?: boolean;
}) {
  const size = task ? 24 : 26;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: round ? 13 : 8,
        backgroundColor: 'white',
        borderWidth: 1.25,
        borderColor: task ? c.muted : c.text,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {checked && (
        <Animated.View
          entering={ZoomIn.duration(motion.duration.selection)}
          exiting={ZoomOut.duration(120)}
          style={{
            width: size,
            height: size,
            borderRadius: round ? 13 : 8,
            backgroundColor: c.text,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Svg width={16} height={16} viewBox="0 0 16 16">
            <Path
              d="M2 8L6 12L14 4"
              stroke="white"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
      )}
    </View>
  );
}
