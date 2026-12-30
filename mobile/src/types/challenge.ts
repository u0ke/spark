import type { Level } from './user';
export interface Brief {
  id: 'coffee' | 'seasonal';
  title: string;
  shortTitle: string;
  description: string;
  goal: string;
  requirements: string[];
  tasks: string[];
  constraint: string;
  practice: string;
  bonus: string;
}
export interface Challenge extends Brief {
  minutes: number;
  level: Level;
}
export interface Session {
  id: string;
  challenge: Challenge;
  checked: number[];
  elapsed: number;
  startedAt: number | null;
}
export interface Result {
  id: string;
  challenge: Challenge;
  elapsed: number;
  checked: number[];
  xp: number;
  day: number;
  streak: number;
}
