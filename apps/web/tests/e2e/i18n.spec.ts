import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { locales, servesArabic } from './locales';

const pages = [
  { locale: 'en', dir: 'ltr', heading: 'Homes across Morocco' },
  { locale: 'fr', dir: 'ltr', heading: 'Des logements partout au Maroc' },
  { locale: 'ar', dir: 'rtl', heading: 'منازل في كل أنحاء المغرب' },
] as const;
const servedPages = pages.filter(({ locale }) => (locales as readonly string[]).includes(locale));

test.describe('languages', () => {
  test('/ redirects to /en for an English browser', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'en-GB' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/en$/);
    await context.close();
  });

  test('/ redirects to /fr for a French browser', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'fr-FR' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/fr$/);
    await context.close();
  });

  for (const { locale, dir, heading } of servedPages) {
    test(`/${locale}: language, direction, one heading, no serious axe issue`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const html = page.locator('html');
      await expect(html).toHaveAttribute('lang', locale);
      await expect(html).toHaveAttribute('dir', dir);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
      await expect(page.locator('h1')).toHaveCount(1);

      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    });
  }
});

test.describe('brand', () => {
  test('brand variables and fonts are applied', async ({ page }) => {
    await page.goto('/en');
    const styles = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      const emphasis = document.querySelector('main h2 em');
      return {
        accent: root.getPropertyValue('--color-accent').trim(),
        radius: root.getPropertyValue('--radius').trim(),
        bodyFont: getComputedStyle(document.body).fontFamily,
        emphasisColor: emphasis ? getComputedStyle(emphasis).color : '',
      };
    });
    expect(styles.accent).toBe('#1c2b3a');
    expect(styles.radius).toBe('0px');
    expect(styles.bodyFont).toContain('Manrope');
    expect(styles.emphasisColor).toBe('rgb(28, 43, 58)');
  });

  test('/ar answers 404 while Arabic is switched off', async ({ page }) => {
    test.skip(servesArabic, 'Arabic is served');
    const response = await page.goto('/ar');
    expect(response?.status()).toBe(404);
  });

  test('Arabic fonts are used on /ar only, and never downloaded elsewhere', async ({ page }) => {
    test.skip(!servesArabic, 'Arabic is switched off');
    const fontFiles: string[] = [];
    page.on('request', (request) => {
      if (request.resourceType() === 'font') fontFiles.push(request.url());
    });

    await page.goto('/en');
    await page.evaluate(() => document.fonts.ready);
    const englishFonts = fontFiles.length;
    const arabicVariableOnEnglish = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--font-family-text-arabic'),
    );
    expect(arabicVariableOnEnglish.trim()).toBe('');

    await page.goto('/ar');
    await page.evaluate(() => document.fonts.ready);
    const arabicBodyFont = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    expect(arabicBodyFont).toContain('Noto Sans Arabic');
    // /ar needs font files that /en never asked for.
    expect(fontFiles.length).toBeGreaterThan(englishFonts);
  });
});
