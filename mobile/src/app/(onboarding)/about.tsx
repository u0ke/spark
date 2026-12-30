import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard, View } from 'react-native';
import { Mascot } from '@/components/animations/Mascot';
import { Button, Screen, Space, Step, T } from '@/components/ui/core';
import { SparkTextInput } from '@/components/ui/SparkTextInput';
import { colors as c } from '@/constants/colors';
import { useSpark } from '@/context/Spark';
import { validate } from '@/types/user';
export default function About() {
  const { profile, update } = useSpark();
  const [submitted, setSubmitted] = useState(false);
  const { invalidName, invalidAge, message } = validate(profile.name, profile.age);
  function next() {
    Keyboard.dismiss();
    setSubmitted(true);
    if (!message) {
      update({ name: profile.name.trim(), age: String(Number(profile.age)) });
      router.push('/preferences');
    }
  }
  return (
    <Screen>
      <Step step={1} />
      <View style={{ marginTop: 24, marginBottom: 48 }}>
        <Mascot plain />
      </View>
      <T kind="title">First, let’s meet you!</T>
      <T kind="small" color={c.muted} style={{ marginTop: 8, marginBottom: 32 }}>
        Tell Spark a little about yourself.
      </T>
      <View style={{ gap: 16 }}>
        <SparkTextInput
          label="Name"
          autoCapitalize="words"
          placeholder="Your name"
          maxLength={48}
          value={profile.name}
          onChangeText={(name) => update({ name })}
          error={submitted && invalidName}
        />
        <SparkTextInput
          label="Age"
          placeholder="Your age"
          maxLength={3}
          keyboardType="number-pad"
          value={profile.age}
          onChangeText={(age) => update({ age })}
          error={submitted && invalidAge}
          onSubmitEditing={next}
        />
        {submitted && !!message && (
          <T accessibilityRole="alert" color={c.error} kind="small">
            {message}
          </T>
        )}
      </View>
      <Space />
      <Button title="Continue" onPress={next} />
    </Screen>
  );
}
