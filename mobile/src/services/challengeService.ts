import { briefs } from '@/data/mockChallenges';
import type { Brief, Challenge } from '@/types/challenge';
import type { Profile } from '@/types/user';
import { validate } from '@/types/user';

// Both handoff briefs are mobile. Keep the complete profile at this boundary for the future API.
export async function generateChallenge(
  profile: Profile,
  previous?: Brief['id'],
): Promise<Challenge> {
  if (
    validate(profile.name, profile.age).message ||
    !profile.interests.length ||
    !Number.isInteger(profile.minutes) ||
    profile.minutes < 5 ||
    profile.minutes > 120
  )
    throw Error('Check your profile, interests and duration.');
  const brief = briefs.find((item) => item.id !== previous);
  if (!brief) throw Error('No brief available.');
  return { ...brief, minutes: profile.minutes, level: profile.level };
}
