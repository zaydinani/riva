import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { locales, servesArabic } from './locales';
const widths = [360, 768, 1440] as const;

test.describe('home', () => {
  test('shows the sections in the design order', async ({ page }) => {
    await page.goto('/en');
    const headings = await page.locator('main h2').allTextContents();
    expect(headings).toEqual([
      'A small agency that knows the street',
      'Why people choose Riva',
      'Three ways to find a home',
      'Chosen this month',
      'Just listed',
      'Stay in three cities',
      'In their words',
      'Asked often',
      "Not found it yet? We'll search for you.",
      'Selling or renting your home?',
      'Find your home in Morocco',
      'Your next evening by the sea starts here',
    ]);
  });

  test('loads the hero film even with reduced motion (owner choice)', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/"]')).toHaveCount(1);
  });

  test('ends on the sunset band with two ways to start', async ({ page }) => {
    await page.goto('/en');
    const band = page.locator('section[aria-labelledby="sunset-title"]');
    await expect(band.getByRole('link', { name: 'Talk to an advisor' })).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\//,
    );
    await band.getByRole('link', { name: 'Browse homes' }).click();
    await expect(page).toHaveURL(/\/en\/properties$/);
  });

  test('is indexable, with canonical, hreflang and JSON-LD', async ({ page }) => {
    await page.goto('/fr');
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/fr$/);
    await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute(
      'href',
      /\/fr$/,
    );
    // Only the languages the site serves are announced.
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveCount(
      servesArabic ? 1 : 0,
    );
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      'href',
      /\/en$/,
    );
    const jsonLd = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent()) ?? '[]',
    );
    expect(jsonLd.map((item: { '@type': string }) => item['@type'])).toEqual([
      'RealEstateAgent',
      'WebSite',
    ]);
  });

  test('the search form sends its choices to the listings page', async ({ page }) => {
    await page.goto('/en');
    const search = page.getByRole('search', { name: 'Search homes' });
    await search.getByLabel('Looking for').selectOption('villa');
    await search.getByLabel('City').selectOption('tangier');
    await search.getByLabel('Budget').selectOption('5000000');
    await search.getByLabel('Bedrooms').selectOption('3');
    await search.getByRole('radio', { name: 'Rent' }).check();
    await search.getByRole('button', { name: 'Search homes' }).click();
    await expect(page).toHaveURL(
      /\/en\/properties\?type=villa&city=tangier&maxPrice=5000000&beds=3&mode=rent$/,
    );
  });

  test('offers and featured homes switch with the keyboard', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('button', { name: /Short stays/ }).focus();
    await page.keyboard.press('Enter');
    const offer = page.getByRole('heading', { level: 3, name: 'Short stays' });
    await expect(offer).toBeFocused();

    const rows = page.getByRole('group', { name: 'Featured homes' }).getByRole('button');
    await rows.nth(1).click();
    await expect(rows.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#chosen-panel h3')).toHaveText('Sea-view apartment, fourth floor');
  });

  test('the newsletter checks the fields, then thanks the visitor', async ({ page }) => {
    await page.goto('/en');
    const form = page.getByRole('form', { name: 'New homes by email' });
    await form.getByRole('button', { name: 'Get new homes' }).click();
    const email = form.getByRole('textbox', { name: 'Email address' });
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    await expect(email).toBeFocused();

    // Real visitors take more than two seconds (the bot check).
    await page.waitForTimeout(2100);
    await email.fill('name@example.com');
    await form.getByRole('checkbox').check();
    await form.getByRole('button', { name: 'Get new homes' }).click();
    await expect(page.getByRole('status')).toContainText('next email with new homes');
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    });

    for (const width of widths) {
      test(`/${locale} at ${width}px: no sideways scroll`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${locale}`);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});
