import { readFileSync } from 'node:fs';
import path from 'node:path';
import { brand, brandCssVariables, fontClassNames } from '@/brand.config';

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** WCAG relative luminance of a #rrggbb colour. */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const [r = 0, g = 0, b = 0] = channels;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

describe('brandCssVariables', () => {
  const css = brandCssVariables();

  it('writes every brand colour and its rgb channels', () => {
    for (const [name, value] of Object.entries(brand.colors)) {
      expect(css).toContain(`--color-${kebab(name)}: ${value};`);
      expect(css).toContain(`--color-${kebab(name)}-rgb:`);
    }
  });

  it('writes the shape values and font stacks', () => {
    expect(css).toContain('--radius: 0px;');
    expect(css).toContain('--border-width: 1px;');
    expect(css).toContain('--shadow-raised:');
    expect(css).toContain('--font-display: var(--font-family-display-latin)');
    expect(css).toContain('--font-text: var(--font-family-text-latin)');
  });

  it('puts the Arabic families first only under :lang(ar)', () => {
    const [latin, arabic] = css.split(':root:lang(ar)');
    expect(latin).not.toContain('arabic');
    expect(arabic).toContain(
      '--font-text: var(--font-family-text-arabic), var(--font-family-text-latin)',
    );
  });
});

describe('fontClassNames', () => {
  it('adds the Arabic font classes only on /ar', () => {
    expect(fontClassNames('en')).not.toContain('arabic');
    expect(fontClassNames('fr')).not.toContain('arabic');
    expect(fontClassNames('ar')).toContain('--font-family-text-arabic');
    expect(fontClassNames('ar')).toContain('--font-family-display-arabic');
  });
});

describe('SCSS colour list', () => {
  it('matches the colours in brand.config.ts', () => {
    // Vitest runs from apps/web (jsdom makes import.meta.url an http URL).
    const file = path.join(process.cwd(), 'src/styles/abstracts/_variables.scss');
    const scss = readFileSync(file, 'utf8');
    const list = /\$colors:\s*\(([^)]*)\)/.exec(scss)?.[1] ?? '';
    const names = list
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);
    expect(names).toEqual(Object.keys(brand.colors).map(kebab));
  });
});

describe('colour contrast (WCAG AA, 4.5:1)', () => {
  const { colors } = brand;
  const textColors = [
    'text',
    'muted',
    'accent',
    'accentHover',
    'statusAvailable',
    'statusOffer',
    'statusClosed',
    'danger',
    'success',
  ] as const;

  it.each(textColors)('%s is readable on page and surface', (name) => {
    expect(contrast(colors[name], colors.page)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors[name], colors.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it('onAccent is readable on accent and placeholder captions on placeholders', () => {
    expect(contrast(colors.onAccent, colors.accent)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.placeholderText, colors.placeholder)).toBeGreaterThanOrEqual(4.5);
  });
});
