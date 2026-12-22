import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { locales, servesArabic } from './locales';
const widths = [360, 768, 1440] as const;

test.describe('properties', () => {
  test('a filter updates the address and the homes', async ({ page }) => {
    await page.goto('/en/properties');
    await expect(page.getByRole('status')).toContainText('12 homes');
    await page.getByRole('radio', { name: /^Buy/ }).check({ force: true });
    await expect(page).toHaveURL(/\/en\/properties\?mode=buy$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Homes for sale in Morocco');
    await expect(page.getByRole('status')).toContainText('5 homes for sale');
    await expect(page.locator('main article h2')).toHaveCount(5);
  });

  test('reads the home search and removes a filter from its chip', async ({ page }) => {
    await page.goto('/en/properties?type=villa&city=tangier&maxPrice=5000000&beds=3&mode=rent');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Homes to rent in Tangier');
    await page.goto('/en/properties?mode=buy&beds=5');
    await expect(page.getByRole('status')).toContainText('1 home matches');
    await page.getByRole('link', { name: /5\+ bed/ }).click();
    await expect(page).toHaveURL(/\/en\/properties\?mode=buy$/);
    await expect(page.getByRole('status')).toContainText('5 homes for sale');
  });

  test('nothing found: a way out', async ({ page }) => {
    await page.goto('/en/properties?maxPrice=1');
    await expect(page.getByRole('heading', { name: 'No homes match these filters' })).toBeVisible();
    await page.getByRole('link', { name: 'Clear all filters' }).first().click();
    await expect(page).toHaveURL(/\/en\/properties$/);
  });

  test('shows more homes without leaving the page', async ({ page }) => {
    await page.goto('/en/properties');
    await expect(page.locator('main article h2')).toHaveCount(10);
    await page.getByRole('link', { name: 'Show more homes' }).click();
    await expect(page).toHaveURL(/page=2$/);
    await expect(page.locator('main article h2')).toHaveCount(12);
  });

  test('map view: one pin per home, chosen from the list', async ({ page }) => {
    await page.goto('/en/properties?mode=buy&view=map');
    const pins = page.locator('.leaflet-marker-icon');
    await expect(pins).toHaveCount(5);
    const rows = page
      .getByRole('button', { pressed: false })
      .filter({ hasText: 'Villa with pool' });
    await rows.first().click();
    await expect(page.locator('main article h2')).toHaveText(
      'Villa with pool and a view of the Strait',
    );
  });

  test('on phones the filters open as a sheet and close with Escape', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/en/properties');
    await page.getByRole('button', { name: /^Filters/ }).click();
    const sheet = page.getByRole('dialog', { name: 'Filters' });
    await expect(sheet).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
  });

  test('pages read from the URL keep their language, and a bare path gets one', async ({
    page,
  }) => {
    if (servesArabic) {
      await page.goto('/ar/properties?mode=buy');
      await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
      await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(/Homes/);
    }
    await page.goto('/fr/properties?beds=2');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Biens au Maroc');
    const response = await page.request.get('/properties?mode=rent', { maxRedirects: 0 });
    expect(response.status()).toBe(307);
    expect(response.headers().location).toMatch(/^\/[a-z]{2}\/properties\?mode=rent$/);
    // The proxy leaves the generated icon alone and adds no hreflang header of its own.
    expect((await page.request.get('/icon')).status()).toBe(200);
    const french = await page.request.get('/fr/properties');
    expect(french.headers().link ?? '').not.toContain('hreflang');
  });

  test('only the offer and city pages are indexed', async ({ page }) => {
    await page.goto('/fr/properties?mode=rent&city=marrakech');
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Biens à louer à Marrakech');
    await page.goto('/fr/properties?mode=rent&beds=2&sort=price-asc');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/fr\/properties\?mode=rent$/,
    );
  });

  for (const locale of locales) {
    for (const view of ['grid', 'map'] as const) {
      test(`/${locale} ${view}: no serious axe issue`, async ({ page }) => {
        await page.goto(`/${locale}/properties?view=${view}`);
        if (view === 'map')
          await expect(page.locator('.leaflet-marker-icon').first()).toBeVisible();
        const results = await new AxeBuilder({ page }).analyze();
        const serious = results.violations.filter(
          (violation) => violation.impact === 'serious' || violation.impact === 'critical',
        );
        expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
      });

      for (const width of widths) {
        test(`/${locale} ${view} at ${width}px: no sideways scroll`, async ({ page }) => {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(`/${locale}/properties?view=${view}`);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
          expect(overflow).toBeLessThanOrEqual(0);
        });
      }
    }
  }
});
