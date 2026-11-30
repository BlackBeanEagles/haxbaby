const clues = [
  ['moon', 'star', 'night'],
  ['garden', 'flower', 'seed'],
  ['music', 'song', 'sound'],
] as const;
const stories = [
  'A little moonlight escaped from this address. Pip found silver dust on the handle.',
  'A seed took root between these slashes. This page may have wandered into the garden.',
  'This address left a tune behind. Pip is following the notes, one small hum at a time.',
  'A paper trail leads away from this address. Pip has put the kettle on and opened a case.',
];
export function createCaseFile(path: string) {
  let clean = path.slice(0, 160);
  try {
    clean = decodeURIComponent(clean);
  } catch {
    /* Keep malformed paths readable. */
  }
  const words = clean
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 5);
  let hash = 2166136261;
  for (const character of clean) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  const category = clues.findIndex((group) => group.some((word) => words.includes(word)));
  return {
    number: Math.abs(hash >>> 0)
      .toString(36)
      .toUpperCase()
      .padStart(7, '0'),
    words,
    story: stories[category === -1 ? 3 : category],
    shelf: ['Moonlit shelves', 'The little greenhouse', 'The listening room', 'The paper trail'][
      category === -1 ? 3 : category
    ],
  };
}
