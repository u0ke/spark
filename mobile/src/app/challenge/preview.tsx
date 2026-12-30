import { Redirect, router } from 'expo-router';
import { View } from 'react-native';
import { ChallengeCard } from '@/components/challenge/ChallengeCard';
import { Button, Header, Screen, Space, T } from '@/components/ui/core';
import { colors as c } from '@/constants/colors';
import { useSpark } from '@/context/Spark';
export default function Preview() {
  const { preview, accept } = useSpark();
  if (!preview) return <Redirect href="/" />;
  return (
    <Screen>
      <View style={{ gap: 16 }}>
        <Header label="CHALLENGE PREVIEW" />
        <ChallengeCard brief={preview} />
      </View>
      <Space />
      <T center kind="small" color={c.muted} style={{ marginBottom: 12 }}>
        You decide when the timer starts.
      </T>
      <Button
        title="Accept Challenge"
        onPress={() => {
          accept(preview);
          if (router.canDismiss()) router.dismissAll();
          router.replace('/challenge/workspace');
        }}
      />
      <Button
        soft
        style={{ marginTop: 8 }}
        title="Generate Another"
        onPress={() =>
          router.replace({ pathname: '/challenge/creating', params: { previous: preview.id } })
        }
      />
    </Screen>
  );
}
