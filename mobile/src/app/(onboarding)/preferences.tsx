import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { colors as c } from '@/constants/colors';
import { images } from '@/constants/images';
import { useSpark } from '@/context/Spark';
import { Button, Screen, Step, T } from '@/components/ui/core';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
const levels = [
  ['Beginner', 'I’m just starting out', images.characters.dropCalm, c.sky],
  ['Intermediate', 'I’ve made a few designs', images.characters.penLook, c.blush],
  ['Advanced', 'I design all the time', images.characters.sparkHappy, c.cream],
] as const;
const styles = [
  ['Minimal', images.styles.minimal, '#F2F1F6'],
  ['Bold', images.styles.bold, '#FFDDD0'],
  ['Retro', images.styles.retro, '#E6D9FB'],
  ['Elegant', images.styles.elegant, c.blush],
  ['Geometric', images.styles.geometric, c.sky],
  ['Playful', images.styles.playful, c.cream],
] as const;
const interests = [
  ['Posters', images.interests.posters, c.blush],
  ['Logos', images.interests.logos, '#E6DFFF'],
  ['Mobile apps', images.interests.mobileApps, '#FFDDD0'],
  ['Websites', images.interests.websites, '#CFF2ED'],
] as const;
function toggle<V>(list: V[], item: V) {
  return list.includes(item) ? list.filter((v) => v !== item) : [...list, item];
}
const grid = { flexDirection: 'row', flexWrap: 'wrap', gap: 12 } as const;
export default function Preferences() {
  const { profile: p, update, saveProfile, saved } = useSpark();
  const [attempted, setAttempted] = useState(false);
  return (
    <Screen gap={32}>
      <Step step={2} />
      <T kind="title">Hey {p.name}, what do you love designing?</T>
      <T kind="subtitle" color={c.muted}>
        Choose your level
      </T>
      <View style={{ gap: 12 }}>
        {levels.map(([label, description, art, color]) => (
          <SelectionCard
            key={label}
            {...{ label, description, art, color }}
            selected={p.level === label}
            onPress={() => update({ level: label })}
          />
        ))}
      </View>
      <T kind="subtitle" color={c.muted}>
        Pick your style
      </T>
      <View style={grid}>
        {styles.map(([label, art, color]) => (
          <SelectionCard
            key={label}
            {...{ label, art, color }}
            selected={p.styles.includes(label)}
            onPress={() => update({ styles: toggle(p.styles, label) })}
          />
        ))}
      </View>
      <T kind="subtitle" color={c.muted}>
        What do you want to design
      </T>
      <View style={grid}>
        {interests.map(([label, art, color]) => (
          <SelectionCard
            interest
            key={label}
            {...{ label, art, color }}
            selected={p.interests.includes(label)}
            onPress={() => update({ interests: toggle(p.interests, label) })}
          />
        ))}
      </View>
      {attempted && !p.interests.length && (
        <T accessibilityRole="alert" color={c.error}>
          Select at least one interest.
        </T>
      )}
      <Button
        title="Continue"
        onPress={() => {
          if (!p.interests.length) {
            setAttempted(true);
            return;
          }
          if (saved.user) saveProfile(p);
          router.push('/duration');
        }}
      />
    </Screen>
  );
}
