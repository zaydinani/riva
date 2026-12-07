import { cities as demoCities } from '@/content/cities';
import { cityValues } from './vocabulary';
import { cityFactsSchema, type City, type CityFacts } from './schemas';

// Checked once at load: every city needs its facts, and wrong content stops the build.
const facts = new Map<City, CityFacts>(
  cityValues.map((city) => {
    const raw = (demoCities as Record<string, unknown>)[city];
    if (!raw) throw new Error(`City ${city} has no entry in content/cities.ts`);
    return [city, cityFactsSchema.parse(raw)];
  }),
);

/** Is this URL segment one of the cities with a page? */
export function isCity(slug: string): slug is City {
  return (cityValues as readonly string[]).includes(slug);
}

/** Every city with a page, in the agency's order (static pages are built for each). */
export async function getCitySlugs(): Promise<City[]> {
  return [...cityValues];
}

/** A city page's numbers, reasons and travel times (the API will serve them later). */
export async function getCityFacts(city: City): Promise<CityFacts> {
  return facts.get(city)!;
}
