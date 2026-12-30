// Run with node --test tests/practice.test.mjs (Node 24 with TypeScript stripping).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../src/types/user.ts';
import {
  clockText,
  currentStreak,
  elapsedAt,
  finish,
  toggleClock,
  toggleTask,
} from '../src/services/session.ts';

const idle = {
  id: 'first',
  startedAt: null,
  elapsed: 0,
  challenge: { minutes: 5, tasks: ['a', 'b', 'c', 'd'] },
  checked: [],
};
test('profile validation allows Unicode names and rejects empty, fractional and out-of-range ages', () => {
  for (const [name, age] of [
    ['  ', '20'],
    ['123', '20'],
    ['Alex', ''],
    ['Alex', '0'],
    ['Alex', '1.5'],
    ['Alex', '121'],
  ])
    assert.ok(validate(name, age).message);
  assert.equal(validate('São', '18').message, '');
});
test('idle, running, background, pause, restart and timeout use elapsed wall time', () => {
  assert.equal(elapsedAt(idle, 90000), 0);
  const running = toggleClock(idle, 1000);
  const restored = JSON.parse(JSON.stringify(toggleTask(running, 1)));
  assert.equal(elapsedAt(restored, 91250), 90250);
  const paused = toggleClock(restored, 91250);
  assert.equal(elapsedAt(paused, 600000), 90250);
  const resumed = toggleClock(paused, 600000);
  assert.equal(elapsedAt(resumed, 600750), 91000);
  assert.equal(elapsedAt(resumed, 999999), 300000);
  assert.equal(toggleClock(resumed, 999999).startedAt, null);
  assert.deepEqual(toggleTask(resumed, 1).checked, []);
  assert.equal(clockText(7200), '120:00');
  assert.equal(clockText(59), '00:59');
});
test('one result per session and one streak increment per local date', () => {
  const session = { ...idle, checked: [0, 1, 2, 3] };
  const day = (n) => new Date(2026, 11, n, 12).getTime();
  let history = finish(session, [], day(30));
  assert.equal(history[0].xp, 50);
  assert.equal(finish(session, history, day(30)), history);
  history = finish({ ...idle, id: 'second', checked: [0] }, history, day(30));
  assert.equal(history[1].streak, 1);
  assert.equal(history[1].xp, 10);
  history = finish({ ...idle, id: 'third' }, history, day(31));
  assert.equal(history[2].streak, 2);
  assert.equal(currentStreak(history[2], day(33)), 0);
  assert.equal(finish({ ...idle, id: 'fourth' }, history, day(33))[3].streak, 1);
});
