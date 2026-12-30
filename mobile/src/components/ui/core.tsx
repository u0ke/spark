import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { PropsWithChildren, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  PressableProps,
  ScrollView,
  StyleSheet,
  Text,
  TextProps,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { motion } from '@/animations/config';
import { colors as c } from '@/constants/colors';
import { images } from '@/constants/images';
import { radius } from '@/constants/radius';
import { spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

export const ui = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  center: { alignItems: 'center', justifyContent: 'center' },
  panel: {
    borderWidth: 1.25,
    borderColor: c.border,
    backgroundColor: c.white,
    borderRadius: 20,
    paddingHorizontal: 19,
    paddingVertical: 14,
  },
  shadow: { boxShadow: '0px 6px 14px #2e147317' },
  fill: { flex: 1 },
});
export function T({
  kind = 'body',
  center,
  color = c.text,
  style,
  ...props
}: TextProps & { kind?: keyof typeof typography; center?: boolean; color?: string }) {
  return (
    <Text
      {...props}
      style={[typography[kind], { color }, center && { textAlign: 'center' }, style]}
    />
  );
}
export const entrance = (index = 0) =>
  FadeInDown.duration(motion.duration.entrance)
    .delay(index * motion.stagger)
    .easing(Easing.bezier(0.215, 0.61, 0.355, 1));
export function Screen({
  children,
  gap = 0,
  footer,
}: PropsWithChildren<{ gap?: number; footer?: React.ReactNode }>) {
  const inset = useSafeAreaInsets();
  const bottom = Math.max(32, inset.bottom);
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: c.background, paddingTop: Math.max(inset.top, 40) }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Animated.View
          entering={entrance()}
          style={{
            flexGrow: 1,
            width: '100%',
            maxWidth: 500,
            alignSelf: 'center',
            paddingHorizontal: spacing.gutter,
            paddingBottom: footer ? 16 : bottom,
            gap,
          }}
        >
          {children}
        </Animated.View>
      </ScrollView>
      {footer && (
        <View
          style={{
            paddingHorizontal: 24,
            paddingTop: 28,
            paddingBottom: bottom,
            width: '100%',
            maxWidth: 500,
            alignSelf: 'center',
          }}
        >
          {footer}
        </View>
      )}
    </KeyboardAvoidingView>
  );
}
export function Space({ min = 16 }: { min?: number }) {
  return <View style={{ flexGrow: 1, minHeight: min }} />;
}
export function feedback() {
  if (Platform.OS !== 'web') void Haptics.selectionAsync().catch(() => {});
}
const Touch = Animated.createAnimatedComponent(Pressable);
type TapProps = Omit<PressableProps, 'style' | 'onPress' | 'children'> & {
  style?: ViewStyle;
  onPress: () => void;
  children: React.ReactNode;
  guard?: boolean;
  buttonColor?: string;
};
export function Tap({
  children,
  onPress,
  guard = false,
  style,
  buttonColor,
  disabled,
  ...props
}: TapProps) {
  const scale = useSharedValue(1);
  const last = useRef(0);
  const [down, setDown] = useState(false);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Touch
      accessibilityRole="button"
      {...props}
      disabled={disabled}
      onPressIn={() => {
        scale.set(withTiming(0.97, { duration: motion.duration.press }));
        if (buttonColor) setDown(true);
      }}
      onPressOut={() => {
        scale.set(withSpring(1, motion.spring));
        if (buttonColor) setDown(false);
      }}
      onPress={() => {
        const now = Date.now();
        if (guard && now - last.current < 600) return;
        last.current = now;
        feedback();
        onPress();
      }}
      style={[
        { minHeight: spacing.minTarget, minWidth: 44 },
        style,
        buttonColor ? { backgroundColor: down ? c.text : buttonColor } : undefined,
        anim,
      ]}
    >
      {buttonColor ? (
        <T
          center
          adjustsFontSizeToFit
          minimumFontScale={0.85}
          numberOfLines={1}
          kind="action"
          color={disabled ? c.muted : down ? c.white : buttonColor === c.soft ? c.purple : c.text}
        >
          {children}
        </T>
      ) : (
        children
      )}
    </Touch>
  );
}
export function Button({
  title,
  onPress,
  soft,
  loading,
  disabled,
  retry,
  style,
}: {
  title: string;
  onPress: () => void;
  soft?: boolean;
  loading?: boolean;
  disabled?: boolean;
  retry?: boolean;
  style?: ViewStyle;
}) {
  return (
    <Tap
      guard
      disabled={disabled || loading}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      onPress={onPress}
      buttonColor={
        disabled ? c.disabled : loading ? c.blue : retry ? c.orange : soft ? c.soft : c.primary
      }
      style={{ ...ui.center, minHeight: 56, borderRadius: 18, paddingHorizontal: 8, ...style }}
    >
      {loading ? 'Preparing…' : title}
    </Tap>
  );
}
export function Progress({ value, color = c.primary }: { value: number; color?: string }) {
  const anim = useAnimatedStyle(() => ({
    width: withTiming(value * 100 + '%', { duration: motion.duration.selection }),
  }));
  return (
    <View style={{ height: 8, backgroundColor: c.border, borderRadius: 4, overflow: 'hidden' }}>
      <Animated.View style={[{ height: 8, backgroundColor: color, borderRadius: 4 }, anim]} />
    </View>
  );
}
export function Step({ step }: { step: number }) {
  return (
    <View style={[ui.row, { paddingHorizontal: 8, gap: 16 }]}>
      <Tap
        guard
        accessibilityLabel="Back"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        style={{
          ...ui.center,
          width: 48,
          height: 48,
          borderRadius: radius.md,
          borderColor: c.border,
          borderWidth: 1.25,
          backgroundColor: c.white,
        }}
      >
        <T kind="heading">←</T>
      </Tap>
      <View style={ui.fill}>
        <Progress value={step / 3} color={step === 2 ? c.denim : c.primary} />
      </View>
      <T kind="small" color={c.muted}>
        {step} of 3
      </T>
    </View>
  );
}
export function Dots({ active, count = 3 }: { active: number; count?: number }) {
  return (
    <View style={[ui.row, ui.center, { height: count === 3 ? 16 : 24 }]}>
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={{
            height: 8,
            width: i === active ? (count === 3 ? 28 : 24) : 8,
            borderRadius: 4,
            backgroundColor:
              count === 3
                ? i === active
                  ? c.denim
                  : '#DED0FA'
                : i === active
                  ? c.yellow
                  : c.cream,
          }}
        />
      ))}
    </View>
  );
}
export function Header({ label }: { label: string }) {
  return (
    <View style={[ui.row, { minHeight: 48 }]}>
      <Image
        contentFit="contain"
        source={images.branding.sparkBadge}
        style={{ width: 45, height: 42, marginLeft: -3 }}
      />
      <T kind="heading">Spark</T>
      <T kind="label" color={c.purple} style={{ flex: 1, textAlign: 'right' }}>
        {label}
      </T>
    </View>
  );
}
export function Chips({ values }: { values: string[] }) {
  return (
    <View style={[ui.row, ui.center, { flexWrap: 'wrap' }]}>
      {values.map((v) => (
        <T
          key={v}
          kind="label"
          color={c.purple}
          style={{
            paddingHorizontal: 14,
            paddingVertical: 7,
            backgroundColor: c.soft,
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          {v}
        </T>
      ))}
    </View>
  );
}
