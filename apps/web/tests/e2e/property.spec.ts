import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

import { locales } from './locales';
const widths = [360, 768, 1440] as const;

/** One home of each offer. */
const homes = {
  sale: 'villa-pool-strait-view-tangier',
  rent: 'furnished-penthouse-roof-terrace-casablanca',
  stay: 'family-villa-pool-marrakech',
} as const;

/** The forms treat a request sent within 2 s of the page showing as a bot. */
const waitLikeAPerson = (page: Page) => page.waitForTimeout(2100);

test.describe('property page', () => {
  test('a sale: one H1, facts, sections and its structured data', async ({ page }) => {
    await page.goto(`/en/properties/${homes.sale}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Villa with pool and a view of the Strait',
    );
    await expect(page).toHaveTitle(/Villa with pool/);
    for (const name of ['Features', 'Floor plans', 'Location', 'Book a viewing']) {
      await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
    }
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.join('')).toContain('RealEstateListing');
    expect(jsonLd.join('')).toContain('BreadcrumbList');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`/en/properties/${homes.sale}$`),
    );
  });

  test('a rental shows its lease', async ({ page }) => {
    await page.goto(`/en/properties/${homes.rent}`);
    await expect(page.getByText('Minimum lease')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Book a viewing' })).toBeVisible();
  });

  test('the gallery opens every photo and closes with Escape', async ({ page }) => {
    await page.goto(`/en/properties/${homes.sale}`);
    await page.getByRole('button', { name: /^All \d+ photos$/ }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/^1 of \d+$/)).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(dialog.getByText(/^2 of \d+$/)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('button', { name: /^All \d+ photos$/ })).toBeFocused();
  });

  test('share copies the link on a computer', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(`/en/properties/${homes.sale}`);
    await page.getByRole('button', { name: /^Share/ }).click();
    await expect(page.getByRole('status').filter({ hasText: /copied/i })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(homes.sale);
  });

  test('a viewing request: errors first, then thanks', async ({ page }) => {
    await page.goto(`/en/properties/${homes.sale}`);
    await waitLikeAPerson(page);
    await page.getByRole('button', { name: /^Request / }).click();
    await expect(page.getByText('Write your name.')).toBeVisible();
    await page.getByRole('textbox', { name: 'Your name' }).fill('Amina');
    await page.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('+212 612 345 678');
    await page.getByRole('button', { name: '16:00' }).click();
    await page.getByRole('button', { name: /^Request .*16:00/ }).click();
    await expect(page.getByText(/Thank you, Amina\. .* will confirm/)).toBeVisible();
  });

  test('a stay: dates from the calendar priced in the booking card', async ({ page }) => {
    await page.goto(`/en/properties/${homes.stay}`);
    await expect(page.getByText(/replies in about an hour/)).toBeVisible();
    const calendar = page.locator('#dates');
    await expect(calendar.getByText('Pick your check-in day')).toBeVisible();
    // Pick the first free day, then later days until the stay is long enough (the check-in stays).
    const free = calendar.locator('button[aria-pressed]:enabled');
    await free.first().click();
    for (let index = 1; index < 20; index += 1) {
      if (await calendar.getByText(/nights · /).isVisible()) break;
      await free.nth(index).click();
    }
    await expect(calendar.getByText(/\d+ nights · /)).toBeVisible();
    await expect(page.getByText('Total', { exact: true })).toBeVisible();

    await page.getByRole('textbox', { name: 'Your name' }).fill('Amina');
    await page.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('+212 612 345 678');
    await waitLikeAPerson(page);
    await page.getByRole('button', { name: 'Request to book' }).click();
    await expect(page.getByText(/Thank you, Amina\. .* will confirm/)).toBeVisible();
  });

  test('an unknown home shows the not-found page, kept out of search', async ({ page }) => {
    // The status is checked in thank-you-404.spec.ts (known issue, see docs/PROGRESS.md).
    await page.goto('/en/properties/no-such-home');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page has moved');
    expect(await page.content()).toMatch(/<meta name="robots" content="noindex"/);
  });

  test('the sitemap lists the homes in every language', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const locale of locales) {
      expect(sitemap).toContain(`/${locale}/properties/${homes.sale}`);
    }
  });

  for (const locale of locales) {
    for (const [kind, slug] of Object.entries(homes)) {
      test(`/${locale} ${kind}: no serious axe issue`, async ({ page }) => {
        await page.goto(`/${locale}/properties/${slug}`);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        const results = await new AxeBuilder({ page }).analyze();
        const serious = results.violations.filter(
          (violation) => violation.impact === 'serious' || violation.impact === 'critical',
        );
        expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
      });

      for (const width of widths) {
        test(`/${locale} ${kind} at ${width}px: no sideways scroll`, async ({ page }) => {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(`/${locale}/properties/${slug}`);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
          expect(overflow).toBeLessThanOrEqual(0);
        });
      }
    }
  }
});
