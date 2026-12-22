import { expect, test } from '@playwright/test';
import { expectNoSeriousAxeIssue, expectNoSidewaysScroll } from './helpers';
import { locales } from './locales';

test.describe('thank-you page', () => {
  const forms = [
    { form: 'viewing', title: 'Your viewing request is in' },
    { form: 'stay', title: 'Your stay request is in' },
    { form: 'contact', title: 'Your message is in' },
    { form: 'unknown', title: 'Thank you' },
  ] as const;

  for (const { form, title } of forms) {
    test(`speaks for the ${form} form`, async ({ page }) => {
      await page.goto(`/en/thank-you?form=${form}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByRole('main').locator('ol > li')).toHaveCount(3);
    });
  }

  test('is kept out of search engines and the sitemap', async ({ page, request }) => {
    await page.goto('/en/thank-you?form=stay');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).not.toContain('thank-you');
  });

  test('leads back to the listings', async ({ page }) => {
    await page.goto('/en/thank-you');
    await expect(page.getByRole('link', { name: 'Message us on WhatsApp' })).toHaveAttribute(
      'href',
      /wa\.me/,
    );
    await page.getByRole('main').getByRole('link', { name: 'Back to properties' }).click();
    await expect(page).toHaveURL(/\/en\/properties$/);
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue, no sideways scroll`, async ({ page }) => {
      await page.goto(`/${locale}/thank-you?form=stay`);
      await expectNoSeriousAxeIssue(page);
      await expectNoSidewaysScroll(page, `/${locale}/thank-you?form=stay`);
    });
  }
});

test.describe('404 page', () => {
  test('unknown addresses and unknown homes answer 404 with the site’s own page', async ({
    page,
  }) => {
    for (const path of ['/en/no-such-page', '/en/legal/no-such-document', '/fr/nulle-part']) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(404);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByRole('search')).toBeVisible();
    }
  });

  test('an unknown home answers 404', async ({ page }) => {
    // No loading.tsx may wrap a home's page: it would stream the page before `notFound()`
    // runs, and the 404 page would answer 200.
    const response = await page.goto('/en/properties/no-such-home');
    await expect(page.getByRole('search')).toBeVisible();
    expect(response?.status()).toBe(404);
  });

  test('searches the listings and offers popular pages', async ({ page }) => {
    await page.goto('/en/no-such-page');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page has moved');
    await expect(page).toHaveTitle(/Page not found/);
    await expect(
      page.getByRole('navigation', { name: 'Popular pages' }).getByRole('link'),
    ).toHaveCount(4);
    const search = page.getByRole('search', { name: 'Search homes' });
    await search.getByRole('combobox', { name: 'I want to' }).selectOption('rent');
    await search.getByRole('combobox', { name: 'City' }).selectOption('tangier');
    await search.getByRole('button', { name: 'Search' }).click();
    await expect(page).toHaveURL(/\/en\/properties\?mode=rent&city=tangier$/);
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue, no sideways scroll`, async ({ page }) => {
      await page.goto(`/${locale}/no-such-page`);
      await expectNoSeriousAxeIssue(page);
      await expectNoSidewaysScroll(page, `/${locale}/no-such-page`);
    });
  }
});
