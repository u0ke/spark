export type Level = 'Beginner' | 'Intermediate' | 'Advanced';
export type Style = 'Minimal' | 'Bold' | 'Retro' | 'Elegant' | 'Geometric' | 'Playful';
export type Interest = 'Posters' | 'Logos' | 'Mobile apps' | 'Websites';
export interface Profile {
  name: string;
  age: string;
  level: Level;
  styles: Style[];
  interests: Interest[];
  minutes: number;
}
export const initialProfile: Profile = {
  name: '',
  age: '',
  level: 'Beginner',
  styles: ['Minimal', 'Bold'],
  interests: [],
  minutes: 10,
};
export function validate(name: string, age: string) {
  const invalidName = !/\p{L}/u.test(name);
  const invalidAge = !/^\d{1,3}$/.test(age) || Number(age) < 1 || Number(age) > 120;
  const message =
    !name.trim() || !age
      ? 'Add your name and age so we can get started.'
      : invalidName
        ? 'Enter a name with at least one letter.'
        : invalidAge
          ? 'Enter a whole age from 1 to 120.'
          : '';
  return { invalidName, invalidAge, message };
}
