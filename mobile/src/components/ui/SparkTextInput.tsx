import { useState } from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { colors as c } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { T } from './core';
export function SparkTextInput({
  label,
  error,
  ...props
}: TextInputProps & { label: string; error: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: 8 }}>
      <T kind="action">{label}</T>
      <TextInput
        {...props}
        accessibilityLabel={label}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor={c.muted}
        style={{
          ...typography.body,
          color: c.text,
          borderRadius: 20,
          borderWidth: 1.25,
          borderColor: error ? c.error : focused ? c.primary : c.border,
          backgroundColor: c.white,
          paddingHorizontal: 18,
          height: 56,
        }}
      />
    </View>
  );
}
