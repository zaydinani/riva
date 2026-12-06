import { describe, expect, it } from 'vitest';
import { clientMessagePaths, pickClientMessages } from '@/i18n/clientMessages';
import en from '@/messages/en.json';

describe('pickClientMessages', () => {
  it('keeps only the listed namespaces, nested paths included', () => {
    const picked = pickClientMessages(en);
    expect(Object.keys(picked).sort()).toEqual(
      [...new Set(clientMessagePaths.map((path) => path.split('.')[0]))].sort(),
    );
    expect(Object.keys(picked.home as object).sort()).toEqual(['chosen', 'newsletter', 'offers']);
    expect(picked).not.toHaveProperty('metadata');
  });

  it('every listed path exists in the messages', () => {
    for (const path of clientMessagePaths) {
      const value = path.split('.').reduce<unknown>((node, key) => (node as never)?.[key], en);
      expect(value, path).toBeDefined();
    }
  });
});
