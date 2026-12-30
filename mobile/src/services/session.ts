import type { Result, Session } from '../types/challenge';

export function elapsedAt(session: Session, now: number) {
  const running = session.startedAt === null ? 0 : Math.max(0, now - session.startedAt);
  return Math.min(session.challenge.minutes * 60000, session.elapsed + running);
}
export function toggleClock(session: Session, now: number): Session {
  const elapsed = elapsedAt(session, now);
  const start = session.startedAt === null && elapsed < session.challenge.minutes * 60000;
  return { ...session, elapsed, startedAt: start ? now : null };
}
export function toggleTask(session: Session, index: number): Session {
  const checked = session.checked.includes(index)
    ? session.checked.filter((i) => i !== index)
    : [...session.checked, index];
  return { ...session, checked };
}
// Use local calendar dates, independent of daylight saving or the time of day.
export function localDay(now: number) {
  const date = new Date(now);
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}
export function currentStreak(last: Result | undefined, now: number) {
  return last && localDay(now) - last.day <= 1 ? last.streak : 0;
}
export function finish(session: Session, history: Result[], now: number): Result[] {
  if (history.some((item) => item.id === session.id)) return history;
  const last = history[history.length - 1];
  const day = localDay(now);
  const streak = last?.day === day ? last.streak : currentStreak(last, now) + 1;
  const { id, challenge, checked } = session;
  const elapsed = elapsedAt(session, now);
  const xp = checked.length * 10 + (checked.length === challenge.tasks.length ? 10 : 0);
  return [...history, { id, challenge, elapsed, checked, xp, day, streak }];
}
export function clockText(seconds: number) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
}
