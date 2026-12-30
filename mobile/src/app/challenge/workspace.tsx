import { Redirect, router } from 'expo-router';
import { View } from 'react-native';
import { CountdownTimer } from '@/components/challenge/CountdownTimer';
import { Checklist } from '@/components/challenge/Checklist';
import { Button, Header, Screen, Space, T, ui } from '@/components/ui/core';
import { colors as c } from '@/constants/colors';
import { useSpark } from '@/context/Spark';
import { finish, toggleClock, toggleTask } from '@/services/session';
import type { Session } from '@/types/challenge';
export default function Workspace() {
  const {
    saved: { active, history },
    setSaved,
  } = useSpark();
  if (!active) return <Redirect href={history.length ? '/challenge/celebration' : '/'} />;
  const { challenge, checked } = active;
  function change(transform: (s: Session) => Session) {
    setSaved((prev) =>
      prev.active && prev.active.id === active?.id
        ? { ...prev, active: transform(prev.active) }
        : prev,
    );
  }
  function complete() {
    const time = Date.now();
    setSaved((prev) =>
      prev.active && prev.active.id === active?.id
        ? { ...prev, active: null, history: finish(prev.active, prev.history, time) }
        : prev,
    );
    router.replace('/challenge/celebration');
  }
  return (
    <Screen>
      <Header label="BREWLY   /   MOBILE" />
      <T kind="title" style={{ marginTop: 16 }}>
        {challenge.shortTitle}
      </T>
      <T color={c.muted} style={{ marginTop: 8, marginBottom: 24 }}>
        {challenge.goal}
      </T>
      <View style={{ gap: 16 }}>
        <CountdownTimer
          session={active}
          onToggle={() => {
            const now = Date.now();
            change((s) => toggleClock(s, now));
          }}
        />
        <Checklist
          tasks={challenge.tasks}
          checked={checked}
          toggle={(i) => change((s) => toggleTask(s, i))}
        />
        <View style={ui.row}>
          <Button
            soft
            title="View Assets"
            style={ui.fill}
            onPress={() => router.push('/challenge/resources')}
          />
          <Button
            soft
            title="Get a hint"
            style={ui.fill}
            onPress={() => router.push('/challenge/hint')}
          />
        </View>
      </View>
      <Space />
      <Button title="Complete Challenge" onPress={complete} />
    </Screen>
  );
}
