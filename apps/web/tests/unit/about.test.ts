import { describe, expect, it } from 'vitest';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import ar from '@/messages/ar.json';
import { getAboutContent } from '@/lib/data/about';
import { getAdvisors } from '@/lib/data/listings';
import { aboutContentSchema, timelineEventValues } from '@/lib/data/schemas';
import { formatList } from '@/lib/format';

describe('about content', () => {
  it('loads the demo timeline, oldest first', async () => {
    const { placeholder, timeline } = await getAboutContent();
    expect(placeholder).toBe(true);
    expect(timeline.map((item) => item.year)).toEqual([2017, 2019, 2021, 2023, 2026]);
  });

  it('refuses dates out of order or an event given twice', async () => {
    const content = await getAboutContent();
    const [first, second, ...rest] = content.timeline;
    expect(
      aboutContentSchema.safeParse({ ...content, timeline: [second, first, ...rest] }).success,
    ).toBe(false);
    expect(
      aboutContentSchema.safeParse({
        ...content,
        timeline: [first, { ...second!, key: first!.key }, ...rest],
      }).success,
    ).toBe(false);
  });

  it('has a title and text for every event, in every language', () => {
    for (const messages of [en, fr, ar]) {
      const items = messages.aboutPage.timeline.items as Record<
        string,
        { title: string; text: string }
      >;
      expect(Object.keys(items).sort()).toEqual([...timelineEventValues].sort());
      for (const event of timelineEventValues) {
        expect(items[event]?.title, event).toBeTruthy();
        expect(items[event]?.text, event).toBeTruthy();
      }
    }
  });

  it('has four steps for each offer, in every language', () => {
    for (const messages of [en, fr, ar]) {
      for (const offer of ['buy', 'rent', 'stay'] as const) {
        expect(Object.keys(messages.aboutPage.process.steps[offer])).toEqual([
          'one',
          'two',
          'three',
          'four',
        ]);
      }
    }
  });

  it('lists the team founder first', async () => {
    expect((await getAdvisors()).map((advisor) => advisor.name)).toEqual([
      'Yasmine',
      'Omar',
      'Salma',
      'Karim',
    ]);
  });
});

describe('formatList', () => {
  it('joins items the way each language does', () => {
    expect(formatList(['Tangier', 'Casablanca'], 'en')).toBe('Tangier and Casablanca');
    expect(formatList(['Tanger', 'Casablanca'], 'fr')).toBe('Tanger et Casablanca');
    expect(formatList(['Tanger'], 'fr')).toBe('Tanger');
    expect(formatList(['طنجة', 'الدار البيضاء'], 'ar')).toContain('و');
  });
});
