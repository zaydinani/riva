import { describe, expect, it } from 'vitest';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import ar from '@/messages/ar.json';
import { getCityFacts, getCitySlugs, isCity } from '@/lib/data/cities';
import { getCityAdvisors, getCityListings } from '@/lib/data/listings';
import { cityFactsSchema } from '@/lib/data/schemas';
import { formatDuration } from '@/lib/format';

describe('city pages data', () => {
  it('has a page for each city, and nothing else', async () => {
    expect(await getCitySlugs()).toEqual(['tangier', 'marrakech', 'casablanca']);
    expect(isCity('marrakech')).toBe(true);
    expect(isCity('rabat')).toBe(false);
  });

  it('loads the template numbers', async () => {
    const facts = await getCityFacts('tangier');
    expect(facts.placeholder).toBe(true);
    expect(facts.goodFor).toHaveLength(3);
  });

  it('refuses a reason given twice', async () => {
    const facts = await getCityFacts('tangier');
    expect(cityFactsSchema.safeParse({ ...facts, goodFor: ['sea', 'sea', 'value'] }).success).toBe(
      false,
    );
  });

  it('has every text a city needs, in every language', async () => {
    for (const messages of [en, fr, ar]) {
      for (const city of await getCitySlugs()) {
        const texts = messages.cityPage.cities[city];
        const { goodFor } = await getCityFacts(city);
        for (const reason of goodFor) {
          const item = (texts.goodFor as Record<string, { title: string; text: string }>)[reason];
          expect(item?.title, `${city}.${reason}`).toBeTruthy();
          expect(item?.text, `${city}.${reason}`).toBeTruthy();
        }
        expect(Object.keys(texts.goodFor).sort()).toEqual([...goodFor].sort());
      }
    }
  });
});

describe('city advisors', () => {
  it('follows the brief: one sales advisor per city, Salma for stays everywhere', async () => {
    const names = async (city: Parameters<typeof getCityAdvisors>[0]) =>
      (await getCityAdvisors(city)).map((advisor) => `${advisor.name}:${advisor.role}`);
    expect(await names('tangier')).toEqual(['Yasmine:sales', 'Salma:stays']);
    expect(await names('marrakech')).toEqual(['Omar:sales', 'Salma:stays']);
    expect(await names('casablanca')).toEqual(['Yasmine:sales', 'Karim:rentals', 'Salma:stays']);
  });
});

describe('city homes', () => {
  it('gives up to three homes from the city, featured first, never sold or rented', async () => {
    for (const city of await getCitySlugs()) {
      const { items, total } = await getCityListings(city);
      expect(items.length).toBeLessThanOrEqual(3);
      expect(total).toBeGreaterThanOrEqual(items.length);
      for (const home of items) {
        expect(home.city).toBe(city);
        expect(['sold', 'rented']).not.toContain(home.status);
      }
      const featured = items.map((home) => home.featured);
      expect(featured).toEqual([...featured].sort((a, b) => Number(b) - Number(a)));
    }
  });
});

describe('formatDuration', () => {
  it('writes hours and minutes in each language', () => {
    // French puts a narrow no-break space between the number and its unit.
    const plain = (text: string) => text.replace(/\s/g, ' ');
    expect(plain(formatDuration(130, 'en'))).toBe('2 hrs 10 mins');
    expect(plain(formatDuration(130, 'fr'))).toBe('2 h 10 min');
    expect(plain(formatDuration(20, 'fr'))).toBe('20 min');
    expect(plain(formatDuration(180, 'fr'))).toBe('3 h');
    expect(formatDuration(45, 'ar')).toMatch(/^45 /);
  });
});
