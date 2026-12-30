import { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { Button, Screen, Space, T } from '@/components/ui/core';
import { initialProfile, Profile } from '@/types/user';
import type { Challenge, Result, Session } from '@/types/challenge';

export interface Saved {
  user: Profile | null;
  active: Session | null;
  history: Result[];
}
const initial: Saved = { user: null, active: null, history: [] };
const key = 'spark.practice.v1';
let writes = Promise.resolve();

function useStore() {
  const [saved, setSaved] = useState(initial);
  const [profile, setProfile] = useState(initialProfile);
  const [preview, setPreview] = useState<Challenge>();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    writes
      .then(() => AsyncStorage.getItem(key))
      .then((raw) => {
        if (!live) return;
        if (raw) {
          const data: Saved = JSON.parse(raw);
          if (!Array.isArray(data.history) || !data.user?.interests?.length)
            throw Error('Invalid profile');
          setSaved(data);
          setProfile(data.user);
        }
        setReady(true);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [attempt]);
  useEffect(() => {
    if (!ready || !saved.user) return;
    // Serialize writes so rapid checklist taps cannot overwrite a newer snapshot.
    writes = writes
      .then(() => AsyncStorage.setItem(key, JSON.stringify(saved)))
      .catch(() => {
        Alert.alert('Couldn’t save progress', 'Check your device storage, then try saving again.', [
          { text: 'Retry', onPress: () => setSaved((prev) => ({ ...prev })) },
        ]);
      });
  }, [ready, saved]);
  function saveProfile(user: Profile) {
    setSaved((prev) => ({ ...prev, user }));
  }
  const update = (patch: Partial<Profile>) => setProfile((prev) => ({ ...prev, ...patch }));
  function accept(challenge: Challenge) {
    const session: Session = {
      id: String(Date.now()),
      challenge,
      checked: [],
      elapsed: 0,
      startedAt: null,
    };
    setSaved((prev) => (prev.active ? prev : { ...prev, user: profile, active: session }));
  }
  return {
    profile,
    update,
    preview,
    setPreview,
    accept,
    saved,
    setSaved,
    saveProfile,
    ready,
    failed,
    retry: () => {
      setFailed(false);
      setAttempt((n) => n + 1);
    },
  };
}
const Context = createContext<ReturnType<typeof useStore> | null>(null);
export function SparkProvider({ children }: PropsWithChildren) {
  const store = useStore();
  if (store.failed)
    return (
      <Screen gap={16}>
        <Space />
        <T center>Couldn’t load your saved practice.</T>
        <Button retry title="Try again" onPress={store.retry} />
        <Space />
      </Screen>
    );
  return <Context.Provider value={store}>{children}</Context.Provider>;
}
export function useSpark() {
  const store = useContext(Context);
  if (!store) throw Error('Missing SparkProvider');
  return store;
}
