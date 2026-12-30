export const motion = {
  duration: { press: 120, selection: 200, entrance: 350, transition: 400, mascot: 700 },
  stagger: 60,
  spring: { damping: 16, stiffness: 180, mass: 0.8 },
  stack: { animation: 'default', gestureEnabled: true },
} as const;
