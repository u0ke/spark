import { useEffect, useState } from 'react';
import { AppState, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Button, T, ui } from '@/components/ui/core';
import { colors as c } from '@/constants/colors';
import { elapsedAt, clockText } from '@/services/session';
import type { Session } from '@/types/challenge';

export function CountdownTimer({ session, onToggle }: { session: Session; onToggle: () => void }) {
  const [now, setNow] = useState(Date.now);
  const compact = useWindowDimensions().width < 370;
  const running = session.startedAt !== null;
  const seconds = Math.ceil((session.challenge.minutes * 60000 - elapsedAt(session, now)) / 1000);
  const done = seconds === 0;
  useEffect(() => {
    if (!running || done) return;
    let timer: ReturnType<typeof setTimeout>;
    const start = session.startedAt ?? 0;
    const tick = () => {
      clearTimeout(timer);
      const time = Date.now();
      setNow(time);
      timer = setTimeout(tick, 1000 - ((time - start + session.elapsed) % 1000));
    };
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') tick();
      else clearTimeout(timer);
    });
    tick();
    return () => {
      clearTimeout(timer);
      sub.remove();
    };
  }, [running, done, session.startedAt, session.elapsed]);
  const status = done
    ? 'TIME’S UP'
    : running
      ? 'IN PROGRESS'
      : session.elapsed
        ? 'PAUSED'
        : 'READY';
  return (
    <View
      style={[
        ui.row,
        {
          backgroundColor: c.sky,
          borderRadius: 20,
          paddingHorizontal: compact ? 12 : 20,
          minHeight: 104,
        },
      ]}
    >
      <View style={[ui.fill, ui.center]}>
        <Animated.View key={status} entering={FadeIn.duration(200)} style={{ minHeight: 18 }}>
          <T kind="label" color={c.purple}>
            {status}
          </T>
        </Animated.View>
        <Animated.View
          key={seconds}
          style={{ minHeight: 47 }}
          entering={FadeIn.withInitialValues({ opacity: 0.8 }).duration(120)}
        >
          <T
            kind="display"
            style={{
              fontSize: compact || seconds >= 6000 ? 32 : 40,
              fontVariant: ['tabular-nums'],
            }}
          >
            {clockText(seconds)}
          </T>
        </Animated.View>
      </View>
      <Button
        title={done ? 'Finished' : running ? 'Pause' : session.elapsed ? 'Resume' : 'Start'}
        disabled={done}
        soft={running}
        style={{ width: compact ? 106 : 132, minHeight: 52 }}
        onPress={onToggle}
      />
    </View>
  );
}
