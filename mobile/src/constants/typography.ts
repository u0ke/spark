import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { StyleSheet } from 'react-native';

import { Inter_800ExtraBold } from '@expo-google-fonts/inter/800ExtraBold';
import { PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display/700Bold';
export const fonts = {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  PlayfairDisplay_700Bold,
};

export const typography = StyleSheet.create({
  display: { fontFamily: 'Inter_700Bold', fontSize: 40, lineHeight: 47, letterSpacing: -1.2 },
  title: { fontFamily: 'Inter_700Bold', fontSize: 32, lineHeight: 38, letterSpacing: -0.96 },
  heading: { fontFamily: 'Inter_700Bold', fontSize: 24, lineHeight: 28, letterSpacing: -0.72 },
  subtitle: { fontFamily: 'Inter_600SemiBold', fontSize: 18, lineHeight: 25 },
  action: { fontFamily: 'Inter_600SemiBold', fontSize: 16, lineHeight: 22 },
  small: { fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 19 },
  item: { fontFamily: 'Inter_400Regular', fontSize: 15, lineHeight: 21 },
  label: { fontFamily: 'Inter_600SemiBold', fontSize: 13, lineHeight: 18 },
  body: { fontFamily: 'Inter_400Regular', fontSize: 16, lineHeight: 22 },
  caption: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 18 },
});
