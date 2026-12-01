// Picks the result art from the result name, so a saved result always shows the same art
// on the result screen and on its Saved card
const heroArts = [require('@/assets/images/result-hero.png'), require('@/assets/images/result-hero-b.png')];

export const RESULT_ART_RATIO = 1807 / 870;

export function resultArtFor(name: string) {
  let sum = 0;
  for (const char of name) sum += char.charCodeAt(0);
  return heroArts[sum % heroArts.length];
}
