import { router } from 'expo-router';
import { View } from 'react-native';
import { Mascot } from '@/components/animations/Mascot';
import { Button, Dots, Screen, Space, T, ui } from '@/components/ui/core';
import { colors } from '@/constants/colors';
export function Intro({ last = false }: { last?: boolean }) {
  return (
    <Screen>
      <View style={[ui.center, { height: 48 }]}>
        <T kind="heading">Spark</T>
      </View>
      <Space />
      <Mascot />
      <T center kind="display" style={{ marginTop: 24 }}>
        {last ? 'Let’s find your\ncreative spark.' : 'Hello,\ncreative mind!'}
      </T>
      <T center color={colors.muted} style={{ marginTop: 16, maxWidth: 320, alignSelf: 'center' }}>
        {last
          ? 'Answer three quick questions to get a design challenge that fits your interests and your schedule.'
          : 'Meet Spark, your design playground. Try short AI challenges and build your skills one small win at a time.'}
      </T>
      <Space />
      <Dots active={last ? 2 : 1} />
      <Button
        style={{ marginTop: 24 }}
        title={last ? 'Let’s Go!   ✦' : 'Next   →'}
        onPress={() => router.push(last ? '/about' : '/start')}
      />
    </Screen>
  );
}
