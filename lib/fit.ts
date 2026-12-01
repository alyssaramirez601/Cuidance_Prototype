import type { Product } from '@/data/products';
import { productLibrary, type LibraryEntry } from '@/data/productLibrary';
import { notedIngredients } from '@/lib/explore';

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

export function mayFit(product: Product, areas: string[]): boolean {
  return areas.includes(product.area);
}

// Plain reasons for "Why it may fit you", only from facts we have
export function fitReasons(product: Product, areaLabel: string): string[] {
  const reasons = [`In a care area you picked: ${areaLabel}`];
  const noted = notedIngredients(product).length;
  if (noted) reasons.push(noted === 1 ? '1 ingredient with a reviewed note' : `${noted} ingredients with reviewed notes`);
  if (isFragranceFree(product)) reasons.push('No fragrance on the ingredient list');
  return reasons;
}

// Dec 1 (Alyssa): Relevant keeps the curated order, Best fit puts what may fit first, All lists every product A to Z
export type SortKey = 'relevant' | 'fit' | 'all';

export function sortProducts(list: Product[], sort: SortKey, areas: string[]): Product[] {
  const copy = [...list];
  if (sort === 'relevant') return copy;
  if (sort === 'all') return copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy.sort((a, b) => Number(mayFit(b, areas)) - Number(mayFit(a, areas)));
}
