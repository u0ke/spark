import { router } from 'expo-router';
import { CreativeKit } from '@/components/challenge/CreativeKit';
import { Screen, Header, T, Button } from '@/components/ui/core';
import { colors } from '@/constants/colors';
export default function Resources() {
  return (
    <Screen gap={16} footer={<Button title="Back to Challenge" onPress={() => router.back()} />}>
      <Header label="BREWLY   /   RESOURCES" />
      <T kind="title">Your creative kit</T>
      <T kind="small" color={colors.muted}>
        A starting point for your coffee shop app.
      </T>
      <CreativeKit />
    </Screen>
  );
}
