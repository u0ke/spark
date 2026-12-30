import { router, Redirect } from 'expo-router';
import { useState, useEffect } from 'react';
import { AppState } from 'react-native';
import { Mascot } from '@/components/animations/Mascot';
import { Screen, T, Header, Space, Chips, Button } from '@/components/ui/core';
import { colors as c } from '@/constants/colors';
import { useSpark } from '@/context/Spark';
import { currentStreak } from '@/services/session';
export default function Home() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const sub = AppState.addEventListener('change', () => setNow(Date.now()));
    return () => sub.remove();
  }, []);
  const {
    saved: { user, active, history },
    update,
  } = useSpark();
  if (active) return <Redirect href="/challenge/workspace" />;
  if (!user) return <Redirect href="/" />;
  const streak = currentStreak(history[history.length - 1], now);
  const xp = history.reduce((sum, item) => sum + item.xp, 0);
  function open(path: '/about' | '/duration') {
    if (user) update(user);
    router.push(path);
  }
  return (
    <Screen>
      <Header label={streak + ' DAY STREAK'} />
      <Space />
      <Mascot />
      <T kind="display" center style={{ marginTop: 16 }}>
        Welcome back,{'\n'}
        {user.name}!
      </T>
      <T center color={c.muted} style={{ marginTop: 16, marginBottom: 24 }}>
        Ready for a little design practice?
      </T>
      <Chips values={[user.level, ...user.interests]} />
      <T center kind="caption" color={c.muted} style={{ marginTop: 12 }}>
        {history.length} {history.length === 1 ? 'challenge' : 'challenges'} completed · {xp} XP
      </T>
      <Space />
      <Button title="Choose a duration" onPress={() => open('/duration')} />
      <Button soft style={{ marginTop: 8 }} title="Edit profile" onPress={() => open('/about')} />
    </Screen>
  );
}
