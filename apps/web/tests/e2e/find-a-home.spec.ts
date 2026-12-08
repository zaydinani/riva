import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const locales = ['en', 'fr', 'ar'] as const;
const widths = [360, 768, 1440] as const;

/** The form treats a request sent within 2 s of the page showing as a bot. */
const waitLikeAPerson = (page: Page) => page.waitForTimeout(2100);

async function expectNoSeriousAxeIssue(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
}

/** Fills the three steps in English and stops on the review screen. */
async function fillToReview(page: Page) {
  const form = page.getByRole('form', { name: 'Your request' });
  await form.getByText('Rent long term').click();
  await form.getByText('Apartment', { exact: true }).click();
  await form.getByRole('button', { name: 'Continue' }).click();
  await form.getByText('Casablanca', { exact: true }).click();
  await form.getByRole('textbox', { name: 'Up to' }).fill('20000');
  await form.getByText('Within 3 months').click();
  await form.getByRole('button', { name: 'Continue' }).click();
  await form.getByRole('textbox', { name: 'Your name' }).fill('Amina');
  await form.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('+212 612 345 678');
  await form.getByText(/I agree that Riva contacts me/).click();
  await form.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Step 4 of 4 · Check and send')).toBeVisible();
  return form;
}

test.describe('find me a home', () => {
  test('one H1, metadata and the first step only', async ({ page }) => {
    await page.goto('/en/find-a-home');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Tell us what you need/);
    await expect(page).toHaveTitle(/Find me a home/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/en\/find-a-home$/,
    );
    await expect(page.locator('link[hreflang="ar"]')).toHaveAttribute('href', /\/ar\/find-a-home$/);
    await expect(page.getByText('Step 1 of 4 · What')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Your name' })).toBeHidden();
  });

  test('a step with a missing answer stays put and says why', async ({ page }) => {
    await page.goto('/en/find-a-home');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Choose buy, rent or short stay.')).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Buy' })).toBeFocused();
    await expect(page.getByText('Step 1 of 4 · What')).toBeVisible();
  });

  test('the budget scale follows the offer', async ({ page }) => {
    await page.goto('/en/find-a-home');
    await page.getByText('Book a short stay').click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Budget per night')).toBeVisible();
    await page.getByRole('textbox', { name: 'From' }).fill('9000');
    await page.getByRole('textbox', { name: 'Up to' }).fill('600');
    await page.getByRole('form').getByText('Tangier', { exact: true }).click();
    await page.getByText('No rush').click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(
      page.getByText('Write whole amounts, the first lower than the second.'),
    ).toBeVisible();
  });

  test('review lists the answers, edits a step, then sends', async ({ page }) => {
    // A long journey ending in a server action: under a full parallel run it needs more time.
    test.slow();
    await page.goto('/en/find-a-home');
    const form = await fillToReview(page);
    await expect(form.locator('dd', { hasText: /^Casablanca$/ })).toBeVisible();
    await expect(form.locator('dd', { hasText: /^Up to 20,000/ })).toBeVisible();

    await form.getByRole('button', { name: 'Edit: Where and budget' }).click();
    await expect(page.getByText('Step 2 of 4 · Where and budget')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: /Where and budget/ })).toBeFocused();
    await form.getByText('Tangier', { exact: true }).click();
    await form.getByRole('button', { name: 'Continue' }).click();
    await form.getByRole('button', { name: 'Continue' }).click();
    await expect(form.getByText('Tangier, Casablanca')).toBeVisible();

    await expectNoSeriousAxeIssue(page);
    await waitLikeAPerson(page);
    // "Continue" never sends: nothing has gone before this click.
    await expect(page.getByRole('heading', { name: /^Thank you/ })).toHaveCount(0);
    await form.getByRole('button', { name: 'Send my request' }).click();
    const thanks = page.getByRole('heading', { name: 'Thank you, Amina.' });
    await expect(thanks).toBeVisible({ timeout: 15_000 });
    await expect(thanks).toBeFocused();
    await expect(page.getByRole('link', { name: 'Message us on WhatsApp' })).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\//,
    );
    await expect(page.getByRole('link', { name: 'Browse homes now' })).toHaveAttribute(
      'href',
      '/en/properties',
    );
    await expectNoSeriousAxeIssue(page);
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('every step shows and the form still sends', async ({ page }) => {
      await page.goto('/en/find-a-home');
      const form = page.getByRole('form', { name: 'Your request' });
      await expect(page.getByRole('textbox', { name: 'Your name' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Continue' })).toBeHidden();
      await form.getByText('Buy', { exact: true }).click();
      await form.getByText('Marrakech', { exact: true }).click();
      await form.getByText('As soon as possible').click();
      await form.getByRole('textbox', { name: 'Your name' }).fill('Karim');
      await form.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('0612345678');
      await form.getByText(/I agree that Riva contacts me/).click();
      await page.getByRole('button', { name: 'Send my request' }).click();
      await expect(page.getByRole('heading', { name: 'Thank you, Karim.' })).toBeVisible();
    });
  });

  test('the sitemap lists the page in every language', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const locale of locales) expect(sitemap).toContain(`/${locale}/find-a-home`);
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue, with step errors showing`, async ({ page }) => {
      await page.goto(`/${locale}/find-a-home`);
      await expectNoSeriousAxeIssue(page);
      await page.locator('form button[type="button"]').last().click();
      await expect(page.locator('[data-invalid="true"]')).toHaveCount(1);
      await expectNoSeriousAxeIssue(page);
    });

    for (const width of widths) {
      test(`/${locale} at ${width}px: no sideways scroll on any step`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${locale}/find-a-home`);
        const overflow = () =>
          page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
        expect(await overflow()).toBeLessThanOrEqual(0);
        await page.locator('label:has(input[name="mode"][value="buy"])').click();
        await page.locator('form button[type="button"]').last().click();
        await expect(page.locator('input[name="minBudget"]')).toBeVisible();
        expect(await overflow()).toBeLessThanOrEqual(0);
      });
    }
  }
});
