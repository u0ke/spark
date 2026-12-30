import { router, Redirect } from 'expo-router';
import Animated from 'react-native-reanimated';
import { CelebrationArt } from '@/components/animations/CelebrationArt';
import { Screen, T, Button, Space, ui, entrance } from '@/components/ui/core';
import { colors as c } from '@/constants/colors';
import { useSpark } from '@/context/Spark';

export default function Celebration() {
  const {
    saved: { user, history },
  } = useSpark();
  const result = history[history.length - 1];
  if (!result || !user) return <Redirect href="/" />;
  const seconds = Math.floor(result.elapsed / 1000);
  const stats = [
    ['Time spent', Math.floor(seconds / 60) + ' min ' + (seconds % 60) + ' sec'],
    ['Requirements', result.checked.length + ' of ' + result.challenge.tasks.length],
    ['Experience', '+' + result.xp + ' XP'],
    ['Daily streak', result.streak + (result.streak === 1 ? ' day' : ' days')],
  ];
  return (
    <Screen>
      <CelebrationArt />
      <T kind="title" center style={{ marginTop: 8 }}>
        You did it, {user.name}!
      </T>
      <T center color={c.muted} style={{ marginTop: 12, marginHorizontal: 10, marginBottom: 24 }}>
        Another challenge complete. You’re building creative confidence with every try.
      </T>
      <Animated.View
        entering={entrance(3)}
        style={[ui.panel, ui.shadow, { padding: 21, paddingVertical: 21, gap: 12 }]}
      >
        {stats.map(([label, value], i) => (
          <Animated.View
            entering={entrance(i + 5)}
            key={label}
            style={[ui.row, { minHeight: 32, justifyContent: 'space-between' }]}
          >
            <T kind="item" color={c.muted}>
              {label}
            </T>
            <T kind="action" color={c.purple}>
              {value}
            </T>
          </Animated.View>
        ))}
      </Animated.View>
      <T center color={c.muted} kind="small" style={{ marginTop: 16 }}>
        Practiced visual hierarchy and contrast
      </T>
      <Space />
      <Animated.View entering={entrance(9)} style={{ gap: 8 }}>
        <Button
          title="Try Another Challenge"
          onPress={() =>
            router.replace({
              pathname: '/challenge/creating',
              params: { previous: result.challenge.id },
            })
          }
        />
        <Button soft title="Back to Home" onPress={() => router.replace('/home')} />
      </Animated.View>
    </Screen>
  );
}
