import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { colors as c } from '@/constants/colors';
import { T, Tap, feedback, ui } from '@/components/ui/core';

const min = 5,
  max = 120,
  range = max - min;
const presets = [5, 10, 15, 30, 45, 60];
export function DurationSlider({
  initial,
  onChange,
}: {
  initial: number;
  onChange: (value: number) => void;
}) {
  const [minutes, setMinutes] = useState(initial);
  const [width, setWidth] = useState(342);
  const fraction = useSharedValue((initial - min) / range);
  const last = useSharedValue(initial);
  const length = width - 44;
  const change = useCallback(
    (value: number) => {
      setMinutes(value);
      onChange(value);
    },
    [onChange],
  );
  function choose(value: number) {
    const next = Math.max(min, Math.min(max, value));
    fraction.value = withTiming((next - min) / range, { duration: 120 });
    last.value = next;
    change(next);
  }
  function move(x: number) {
    'worklet';
    const progress = Math.max(0, Math.min(1, (x - 22) / length));
    fraction.value = progress;
    const next = min + Math.round(progress * range);
    if (last.value !== next) {
      last.value = next;
      scheduleOnRN(change, next);
      if (next % 5 === 0) scheduleOnRN(feedback);
    }
  }
  const drag = Gesture.Pan()
    .minDistance(0)
    .onBegin((e) => move(e.x))
    .onUpdate((e) => move(e.x))
    .onFinalize(() => {
      fraction.value = withTiming((last.value - min) / range, { duration: 80 });
    });
  const thumb = useAnimatedStyle(() => ({ transform: [{ translateX: fraction.value * length }] }));
  const fill = useAnimatedStyle(() => ({ width: fraction.value * length }));
  function adjust(direction: number) {
    return (
      <Tap
        accessibilityLabel={direction < 0 ? 'Decrease minutes' : 'Increase minutes'}
        disabled={direction < 0 ? minutes === min : minutes === max}
        onPress={() => choose(minutes + direction)}
        style={{ ...ui.center, backgroundColor: c.soft, width: 48, height: 48, borderRadius: 24 }}
      >
        <T kind="heading" color={c.purple}>
          {direction < 0 ? '−' : '+'}
        </T>
      </Tap>
    );
  }
  return (
    <View>
      <View
        style={[
          ui.row,
          { justifyContent: 'space-between', paddingHorizontal: 10, marginBottom: 16 },
        ]}
      >
        {adjust(-1)}
        <View style={ui.row}>
          <T kind="display" style={{ fontSize: width < 310 ? 46 : 60, lineHeight: 68 }}>
            {minutes}
          </T>
          <T kind="subtitle" color={c.muted}>
            min
          </T>
        </View>
        {adjust(1)}
      </View>
      <GestureDetector gesture={drag}>
        <Animated.View
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel="Duration in minutes"
          accessibilityValue={{ min, max, now: minutes }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) =>
            choose(minutes + (e.nativeEvent.actionName === 'increment' ? 1 : -1))
          }
          style={{ height: 44, justifyContent: 'center' }}
        >
          <View
            style={{ marginHorizontal: 18, height: 8, borderRadius: 4, backgroundColor: c.border }}
          >
            <Animated.View
              style={[{ height: 8, borderRadius: 4, backgroundColor: c.denim }, fill]}
            />
          </View>
          <Animated.View
            style={[
              ui.center,
              {
                position: 'absolute',
                left: 0,
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: c.denim,
              },
              thumb,
            ]}
          >
            <T kind="label" color="white">
              Ⅱ
            </T>
          </Animated.View>
        </Animated.View>
      </GestureDetector>
      <View style={[ui.row, { justifyContent: 'space-between', marginTop: 12, marginBottom: 8 }]}>
        <T kind="caption" color={c.muted}>
          5 min
        </T>
        <T kind="caption" color={c.muted}>
          120 min
        </T>
      </View>
      <View
        style={[ui.row, { gap: Math.max(1, Math.min(6, (width - 264) / 5)), flexWrap: 'wrap' }]}
      >
        {presets.map((n) => (
          <Tap
            key={n}
            accessibilityLabel={n + ' minutes'}
            accessibilityState={{ selected: n === minutes }}
            style={{
              ...ui.center,
              flex: 1,
              height: 48,
              borderWidth: 1.25,
              borderRadius: 16,
              borderColor: n === minutes ? c.primary : c.border,
              backgroundColor: n === minutes ? c.primary : c.white,
            }}
            onPress={() => choose(n)}
          >
            <T kind="action">{n}</T>
          </Tap>
        ))}
      </View>
    </View>
  );
}
