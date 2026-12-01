import type { Product } from '@/data/products';
import { productLibrary, type LibraryEntry } from '@/data/productLibrary';
import { productShades } from '@/data/shades';
import { notedIngredients } from '@/lib/explore';
import { pickedAreas, type SavedAnswers } from '@/lib/quizFlow';

// "May fit" signals for the blended Explore (Dec 1). Products only know their care area, ingredients and
// the Product Library's claims and safety note, so fit stays honest: it's the care areas the person
// picked in the quiz, plus what the label itself says. Never a promise and never a diagnosis.

export function libraryFor(product: Product): LibraryEntry | undefined {
  return productLibrary[product.id];
}

const FRAGRANCE = /\b(fragrance|parfum|perfume)\b/i;

// Fragrance-free when neither the ingredient list nor the Product Library's safety note mentions fragrance
export function isFragranceFree(product: Product): boolean {
  const lib = libraryFor(product);
  if (lib && /contains fragrance/i.test(lib.safety)) return false;
  return !product.ingredients.some((i) => FRAGRANCE.test(i));
}

// Dec 1 (Alyssa): "may fit" uses the details people gave, not only the care area, so the badge means
// something inside your own area. Each answer below points at the product types it's about. Answers
// that don't point at a type (Full makeup look, I'm not sure yet) leave the whole area open.
const PRODUCT_TYPES: Record<string, Record<string, string[]>> = {
  m1_area: {
    base: ['foundation', 'concealer', 'setting'],
    cheeks: ['blush', 'contour'],
    lips: ['oil'],
    eyes: ['eyes'],
    brows: ['eyes'],
  },
  s3_goal: {
    moisture: ['face-moisturizer', 'mists-essences'],
    cleansing: ['toner'],
    texture_finish: ['toner', 'sunscreen'],
  },
  h2_goal: {
    moisture: ['leave-in', 'oils-serums', 'shampoo'],
    definition: ['leave-in', 'oils-serums'],
    frizz: ['leave-in', 'oils-serums', 'heat-protectant'],
    wash_day: ['shampoo'],
    styling: ['heat-protectant', 'volume'],
    heat_color: ['heat-protectant', 'color-bleach', 'leave-in'],
  },
  h3_styling: {
    heat: ['heat-protectant'],
    color: ['color-bleach'],
  },
  b1_area: {
    cleansing_moisture: ['body-wash', 'lotions', 'body-butters', 'serums-oils'],
    fragrance: ['mists'],
    hands_feet: ['hand-foot-cream'],
  },
};

const typeOf = (product: Product) => product.sub ?? product.category;

function wantedTypes(answers: SavedAnswers, area: string): Set<string> {
  const wanted = new Set<string>();
  for (const [questionId, byAnswer] of Object.entries(PRODUCT_TYPES)) {
    if (!questionId.startsWith(area[0])) continue;
    for (const id of answers[questionId] ?? []) for (const t of byAnswer[id] ?? []) wanted.add(t);
  }
  return wanted;
}

// Shade answers: "Finding shades or colors" or "A specific color or shade"
function wantsShades(answers: SavedAnswers): boolean {
  return (answers.m2_goal ?? []).includes('shades') || (answers.m4_priority ?? []).includes('specific_shade');
}

// Sensitive skin, or a fragrance preference, keeps skin and body picks to fragrance-free labels
function wantsFragranceFree(answers: SavedAnswers): boolean {
  return ['very', 'sometimes'].some((id) => (answers.s2_sensitivity ?? []).includes(id)) || (answers.s3_goal ?? []).includes('fragrance');
}

export type FitMatch = { area: boolean; type: boolean; shades: boolean; fragranceFree: boolean };

export function fitMatch(product: Product, answers: SavedAnswers): FitMatch | null {
  if (!pickedAreas(answers).includes(product.area)) return null;
  const wanted = wantedTypes(answers, product.area);
  const type = wanted.has(typeOf(product)) || (product.category === 'eyes' && wanted.has('eyes'));
  const shades = product.area === 'makeup' && wantsShades(answers) && (product.hasShades || Boolean(productShades[product.id]));
  const needsFree = (product.area === 'skin' || product.area === 'body') && wantsFragranceFree(answers);
  const fragranceFree = needsFree && isFragranceFree(product);
  if (needsFree && !fragranceFree) return null;
  // No detail that points at a product type: the whole care area stays open
  if (wanted.size > 0 && !type && !shades) return null;
  return { area: true, type, shades, fragranceFree };
}

export function mayFit(product: Product, answers: SavedAnswers): boolean {
  return fitMatch(product, answers) !== null;
}

// Plain reasons for "Why it may fit you", only from facts we have
export function fitReasons(product: Product, areaLabel: string, answers: SavedAnswers): string[] {
  const match = fitMatch(product, answers);
  const reasons = [`In a care area you picked: ${areaLabel}`];
  if (match?.type) reasons.push('The kind of product you said you’re exploring');
  if (match?.shades) reasons.push('Has a shade range to compare, and you asked about shades');
  const noted = notedIngredients(product).length;
  if (noted) reasons.push(noted === 1 ? '1 ingredient with a reviewed note' : `${noted} ingredients with reviewed notes`);
  if (isFragranceFree(product)) reasons.push('No fragrance on the ingredient list');
  return reasons;
}

// Dec 1 (Alyssa): Relevant keeps the curated order, Best fit puts what may fit first, All lists every product A to Z
export type SortKey = 'relevant' | 'fit' | 'all';

export function sortProducts(list: Product[], sort: SortKey, answers: SavedAnswers): Product[] {
  const copy = [...list];
  if (sort === 'relevant') return copy;
  if (sort === 'all') return copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy.sort((a, b) => Number(mayFit(b, answers)) - Number(mayFit(a, answers)));
}
