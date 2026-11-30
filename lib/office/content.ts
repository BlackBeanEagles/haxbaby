export const files = [
  {
    name: 'A very important sock',
    tag: 'PERSONAL EFFECTS',
    description: 'One sock. One missing friend. A very small reunion.',
    item: 'A PERFECT PAIR',
    hint: 'Find its other half',
    symbol: '♧',
    receiptLabel: 'A pair reunited',
  },
  {
    name: 'A perfectly good someday',
    tag: 'UNFINISHED BUSINESS',
    description:
      'Someone left this here while waiting for the right moment. Give it a little room to grow.',
    item: 'A LITTLE BIT OF COURAGE',
    hint: 'Grow a little beginning',
    symbol: '✳',
    receiptLabel: 'A someday grown',
  },
  {
    name: 'Your missing page',
    tag: 'DIGITAL WANDERERS',
    description: 'We checked every drawer. The page isn’t here. But Pip has a letter for you.',
    item: 'ONE (1) FOUND HUMAN',
    hint: 'Open a letter from Pip',
    symbol: '♡',
    receiptLabel: 'A kindness found',
  },
];
export const routes = [
  { title: 'The front desk', href: '/', description: 'A familiar place to start again.' },
  {
    title: 'The lost property archive',
    href: '/archive',
    description: 'Small stories from the things left behind.',
  },
  {
    title: 'About the department',
    href: '/about',
    description: 'Meet the office and its very small mission.',
  },
];
export const pipLines = [
  'Oh! A person. I mostly get socks.',
  'Take your time. The internet can wait.',
  'My filing system runs on kindness. And biscuits.',
  'A wrong turn is still a turn you took. Very brave.',
  'Between us, I’ve never actually found the stapler.',
];

export const RECEIPT_VIEW = files.length;
