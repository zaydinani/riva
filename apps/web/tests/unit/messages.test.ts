import ar from '@/messages/ar.json';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import type { routing } from '@/i18n/routing';

type Messages = { [key: string]: string | Messages };

/** Every key path with its text: `home.hero.title` → "Homes across <em>Morocco</em>". */
function flatten(messages: Messages, prefix = ''): Map<string, string> {
  const entries = new Map<string, string>();
  for (const [key, value] of Object.entries(messages)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') entries.set(path, value);
    else for (const [childPath, text] of flatten(value, path)) entries.set(childPath, text);
  }
  return entries;
}

const byLocale = { en, fr, ar } satisfies Record<(typeof routing.locales)[number], Messages>;
const reference = flatten(en);

describe.each(Object.entries(byLocale))('messages/%s.json', (_locale, messages) => {
  const entries = flatten(messages);

  it('has exactly the same keys as English', () => {
    expect([...entries.keys()].sort()).toEqual([...reference.keys()].sort());
  });

  it('has no empty text', () => {
    for (const [path, text] of entries) expect(text.trim(), path).not.toBe('');
  });

  it('keeps the same rich-text tags as English', () => {
    const tags = (text: string) => text.match(/<\/?[a-z]+>/g) ?? [];
    for (const [path, text] of entries)
      expect(tags(text), path).toEqual(tags(reference.get(path) ?? ''));
  });
});
