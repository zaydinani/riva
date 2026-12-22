import { describe, expect, it } from 'vitest';
import { faqGroups, faqGroupValues } from '@/config/faq';
import { findLegalDoc, legalDocs } from '@/config/legal';
import { thankYouForm, thankYouFormValues } from '@/config/thankYou';
import { contentLocales } from '@/i18n/routing';
import ar from '@/messages/ar.json';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';

const messages = { en, fr, ar };

type Tree = { [key: string]: Tree | string };
const at = (tree: unknown, path: string): unknown =>
  path.split('.').reduce<unknown>((node, key) => (node as Tree | undefined)?.[key], tree);

describe('legal documents', () => {
  it('have unique slugs and keys', () => {
    expect(new Set(legalDocs.map((doc) => doc.slug)).size).toBe(legalDocs.length);
    expect(new Set(legalDocs.map((doc) => doc.key)).size).toBe(legalDocs.length);
  });

  it('are found by slug, and only by a known one', () => {
    expect(findLegalDoc('stay-terms')?.key).toBe('stayTerms');
    expect(findLegalDoc('stayTerms')).toBeUndefined();
    expect(findLegalDoc('')).toBeUndefined();
  });

  it.each(contentLocales)('have a title, an intro and every section in %s', (locale) => {
    for (const doc of legalDocs) {
      const base = `legalPage.docs.${doc.key}`;
      expect(at(messages[locale], `${base}.title`), `${locale} ${base}.title`).toEqual(
        expect.any(String),
      );
      expect(at(messages[locale], `${base}.intro`), `${locale} ${base}.intro`).toEqual(
        expect.any(String),
      );
      for (const section of doc.sections) {
        const path = `${base}.sections.${section}`;
        expect(at(messages[locale], `${path}.title`), `${locale} ${path}`).toEqual(
          expect.any(String),
        );
        expect(at(messages[locale], `${path}.text`), `${locale} ${path}`).toEqual(
          expect.any(String),
        );
      }
      expect(Object.keys(at(messages[locale], `${base}.sections`) as Tree)).toEqual([
        ...doc.sections,
      ]);
    }
  });
});

describe('FAQ groups', () => {
  it('list the four groups in page order', () => {
    expect(faqGroupValues).toEqual(['buying', 'renting', 'stays', 'owners']);
  });

  it.each(contentLocales)('have a question and an answer for every item in %s', (locale) => {
    for (const group of faqGroupValues) {
      expect(at(messages[locale], `faq.${group}.title`)).toEqual(expect.any(String));
      for (const item of faqGroups[group]) {
        const path = `faq.${group}.items.${item}`;
        expect(at(messages[locale], `${path}.question`), `${locale} ${path}`).toEqual(
          expect.any(String),
        );
        expect(at(messages[locale], `${path}.answer`), `${locale} ${path}`).toEqual(
          expect.any(String),
        );
      }
    }
  });
});

describe('thankYouForm', () => {
  it('keeps a known form', () => {
    for (const value of thankYouFormValues) expect(thankYouForm(value)).toBe(value);
  });

  it('reads anything else as general', () => {
    expect(thankYouForm(undefined)).toBe('general');
    expect(thankYouForm('')).toBe('general');
    expect(thankYouForm('newsletter')).toBe('general');
    expect(thankYouForm(['stay', 'viewing'])).toBe('general');
  });

  it.each(contentLocales)('has a text for every form in %s', (locale) => {
    for (const value of [...thankYouFormValues, 'general']) {
      expect(at(messages[locale], `thankYouPage.forms.${value}`), `${locale} ${value}`).toEqual(
        expect.anything(),
      );
    }
  });
});

describe('client-ready texts', () => {
  // A word in [BRACKETS] is a value someone forgot to fill in.
  const leftovers = (node: Tree | string, path: string): string[] =>
    typeof node === 'string'
      ? /\[[^\]<>{}]+\]/.test(node)
        ? [`${path}: ${node}`]
        : []
      : Object.entries(node).flatMap(([key, value]) => leftovers(value, `${path}.${key}`));

  it.each(contentLocales)('%s has no bracketed placeholder left', (locale) => {
    expect(leftovers(messages[locale] as Tree, locale)).toEqual([]);
  });
});
