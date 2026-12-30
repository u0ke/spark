import { router } from 'expo-router';
import { Mascot } from '@/components/animations/Mascot';
import { Screen, Space, Button, T } from '@/components/ui/core';
import { colors } from '@/constants/colors';
export default function Hint() {
  return (
    <Screen>
      <Space />
      <Mascot plain small />
      <T center kind="heading" style={{ marginTop: 32 }}>
        A fresh perspective
      </T>
      <T
        center
        color={colors.muted}
        style={{ maxWidth: 300, alignSelf: 'center', marginTop: 16, fontSize: 18, lineHeight: 25 }}
      >
        Squint at your screen. What do you notice first? Is that what a customer needs to see before
        ordering?
      </T>
      <Space />
      <Button title="Back to Challenge" onPress={() => router.back()} />
    </Screen>
  );
}
