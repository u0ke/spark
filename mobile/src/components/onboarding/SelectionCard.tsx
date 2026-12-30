import { Image } from 'expo-image';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { motion } from '@/animations/config';
import { colors as c } from '@/constants/colors';
import { Check } from '@/components/ui/Check';
import { Tap, T } from '@/components/ui/core';
interface Props {
  label: string;
  art: number;
  color: string;
  selected: boolean;
  onPress: () => void;
  description?: string;
  interest?: boolean;
}
export function SelectionCard({
  label,
  art,
  color,
  selected,
  onPress,
  description,
  interest,
}: Props) {
  const narrow = useWindowDimensions().width < 370;
  const border = useAnimatedStyle(() => ({
    borderColor: withTiming(selected ? c.text : 'transparent', {
      duration: motion.duration.selection,
    }),
    backgroundColor: withTiming(selected ? '#17151F05' : '#17151F00', {
      duration: motion.duration.selection,
    }),
  }));
  const artWidth =
    (label === 'Intermediate' ? 330 : label === 'Advanced' ? 236 : 230) * (narrow ? 0.8 : 1);
  const pad = narrow ? 10 : 16;
  return (
    <Tap
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole={description ? 'radio' : 'checkbox'}
      accessibilityState={{ checked: selected }}
      style={{
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: color,
        minHeight: description ? 140 : undefined,
        width: description ? '100%' : '47%',
        flexGrow: description ? 0 : 1,
        aspectRatio: description ? undefined : 165 / (interest ? 212 : 160),
      }}
    >
      <Image
        contentFit="contain"
        source={art}
        style={
          description
            ? {
                position: 'absolute',
                right: (narrow ? 60 : 86) - artWidth / 2,
                top: 94 - (artWidth * 122) / 330,
                width: artWidth,
                height: (artWidth * 244) / 330,
              }
            : StyleSheet.absoluteFill
        }
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: description ? 12 : 4,
          paddingHorizontal: description ? 20 : pad,
          paddingVertical: description ? 22 : 16,
        }}
      >
        {description && <Check checked={selected} round />}
        <View style={{ flex: 1 }}>
          <T kind="action" style={narrow ? { fontSize: 14 } : undefined}>
            {label}
          </T>
          {description && (
            <T style={{ marginTop: 6, maxWidth: narrow ? 108 : 126 }}>{description}</T>
          )}
        </View>
        {!description && <Check checked={selected} />}
      </View>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { borderRadius: 24, borderWidth: 2.5 }, border]}
      />
    </Tap>
  );
}
