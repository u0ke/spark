import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Screen, Space, Step, T } from '@/components/ui/core';
import { DurationSlider } from '@/components/onboarding/DurationSlider';
import { colors as c } from '@/constants/colors';
import { images } from '@/constants/images';
import { useSpark } from '@/context/Spark';
export default function Duration() {
  const { profile, update, saveProfile } = useSpark();
  const [minutes, setMinutes] = useState(profile.minutes);
  return (
    <Screen>
      <Step step={3} />
      <T kind="title" center style={{ marginTop: 56 }}>
        How much time do{'\n'}you have?
      </T>
      <Space />
      <Image
        contentFit="contain"
        source={images.illustrations.clockBlue}
        style={{
          alignSelf: 'center',
          width: 88,
          height: 88,
          marginBottom: 20,
          marginTop: 26,
          transform: [{ rotate: '8deg' }],
        }}
      />
      <DurationSlider initial={profile.minutes} onChange={setMinutes} />
      <T center color={c.muted} kind="small" style={{ marginTop: 24 }}>
        Tap the bar or use − and + for one minute.
      </T>
      <Space />
      <Button
        title="Generate My Challenge   ✦"
        onPress={() => {
          update({ minutes });
          if (profile.interests.length) saveProfile({ ...profile, minutes });
          router.push('/challenge/creating');
        }}
      />
    </Screen>
  );
}
