import type { Brief } from '@/types/challenge';
const guidance = {
  constraint: 'Use up to three colors.',
  practice: 'Guide the eye to one action.',
  bonus: 'Show a sold-out state.',
};
export const briefs: Brief[] = [
  {
    ...guidance,
    id: 'coffee',
    title: 'Design a coffee shop app',
    shortTitle: 'Coffee shop app',
    description:
      'Create a welcoming mobile home screen where customers can discover a drink and order it.',
    goal: 'Help customers discover a featured drink and place an order from one screen.',
    requirements: [
      'Design one mobile home screen.',
      'Feature one drink.',
      'Include a clear order button.',
      'Create a clear visual hierarchy.',
    ],
    tasks: [
      'One mobile layout',
      'Featured drink',
      'Clear order button',
      'Consistent visual hierarchy',
    ],
  },
  {
    ...guidance,
    id: 'seasonal',
    title: 'Design a seasonal drink card',
    shortTitle: 'Seasonal drink card',
    description: 'Help a customer decide whether to try Brewly’s new seasonal latte.',
    goal: 'Help customers see the price of a featured latte and order it from a single mobile card.',
    requirements: [
      'Create one mobile product card.',
      'Feature a seasonal drink.',
      'Add a clear order button.',
      'Make the price easy to spot.',
    ],
    tasks: ['One mobile product card', 'Seasonal drink', 'Clear order button', 'Visible price'],
  },
];
