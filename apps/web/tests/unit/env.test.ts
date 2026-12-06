import { describe, expect, it } from 'vitest';
import { parseEnv } from '@/lib/env';

describe('parseEnv', () => {
  it('uses safe defaults when nothing is set', () => {
    const env = parseEnv({});
    expect(env.DATA_SOURCE).toBe('demo');
    expect(env.NEXT_PUBLIC_SITE_URL).toBe('http://localhost:3000');
    expect(env.API_URL).toBeUndefined();
  });

  it('removes a trailing slash from the site URL', () => {
    expect(parseEnv({ NEXT_PUBLIC_SITE_URL: 'https://riva.example/' }).NEXT_PUBLIC_SITE_URL).toBe(
      'https://riva.example',
    );
  });

  it('treats an empty API_URL as unset', () => {
    expect(parseEnv({ API_URL: '' }).API_URL).toBeUndefined();
  });

  it('refuses an unknown data source', () => {
    expect(() => parseEnv({ DATA_SOURCE: 'mock' })).toThrow(/DATA_SOURCE/);
  });

  it('requires API_URL in api mode', () => {
    expect(() => parseEnv({ DATA_SOURCE: 'api' })).toThrow(/API_URL is required/);
    expect(parseEnv({ DATA_SOURCE: 'api', API_URL: 'http://localhost:4000' }).API_URL).toBe(
      'http://localhost:4000',
    );
  });

  it('refuses a site URL that is not a URL', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_SITE_URL: 'riva' })).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });
});
