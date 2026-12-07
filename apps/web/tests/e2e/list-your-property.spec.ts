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

test.describe('list your property', () => {
  test('one H1, metadata, sections in order', async ({ page }) => {
    await page.goto('/en/list-your-property');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sell or rent out your home');
    await expect(page).toHaveTitle(/List your property/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/en\/list-your-property$/,
    );
    const titles = await page.getByRole('heading', { level: 2 }).allTextContents();
    expect(titles.slice(0, 4)).toEqual([
      'Five steps, one advisor',
      'Everything a buyer needs to decide',
      'What is your home worth?',
      'Before you list',
    ]);
  });

  test('the switch changes the steps and the fee, and picks the same choice in the form', async ({
    page,
  }) => {
    await page.goto('/en/list-your-property');
    const how = page.getByRole('region', { name: 'Five steps, one advisor' });
    await expect(how.getByText('2.5%')).toBeVisible();
    await how.getByRole('button', { name: 'Rent out' }).click();
    await expect(how.getByText('1 month of rent')).toBeVisible();
    await expect(how.getByRole('heading', { name: 'Lease and inventory' })).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Rent out' })).toBeChecked();

    await page.getByText('Rent for short stays').click();
    await expect(how.getByRole('button', { name: 'Short stays' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(how.getByText('20%')).toBeVisible();
  });

  test('the hero button leads to the valuation form', async ({ page }) => {
    await page.goto('/en/list-your-property');
    await page.getByRole('link', { name: 'Get a free valuation' }).click();
    await expect(page).toHaveURL(/#valuation$/);
    await expect(page.getByRole('form', { name: 'Free valuation' })).toBeInViewport();
  });

  test('an empty form says what is missing and focuses the first answer', async ({ page }) => {
    await page.goto('/en/list-your-property');
    const form = page.getByRole('form', { name: 'Free valuation' });
    await form.getByRole('button', { name: 'Ask for my valuation' }).click();
    await expect(form.getByText('Some answers need a look.')).toBeVisible();
    await expect(form.getByText('Choose the city.')).toBeVisible();
    await expect(form.getByRole('radio', { name: 'Tangier' })).toBeFocused();
    await expectNoSeriousAxeIssue(page);
  });

  test('a complete request is thanked on the page', async ({ page }) => {
    // A long journey ending in a server action: under a full parallel run it needs more time.
    test.slow();
    await page.goto('/en/list-your-property');
    const form = page.getByRole('form', { name: 'Free valuation' });
    await form.getByText('Marrakech', { exact: true }).click();
    await form.getByText('Riad', { exact: true }).click();
    await form.getByRole('textbox', { name: 'Living area (m²)' }).fill('240');
    await form.getByText('4', { exact: true }).click();
    await form.getByRole('textbox', { name: /^Address or area/ }).fill('Derb Sidi Bouloukat');
    await form.getByRole('textbox', { name: 'Your name' }).fill('Leila');
    await form.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('+212 661 234 567');
    await form.getByText(/I agree that Riva contacts me/).click();
    await waitLikeAPerson(page);
    await form.getByRole('button', { name: 'Ask for my valuation' }).click();
    const thanks = page.getByRole('heading', { name: 'Thank you, Leila.' });
    await expect(thanks).toBeFocused({ timeout: 15_000 });
    await expect(page.getByRole('status')).toContainText('within 48 hours');
    await expectNoSeriousAxeIssue(page);
  });

  test('the owner questions open one at a time and lead to the FAQ', async ({ page }) => {
    await page.goto('/en/list-your-property');
    const faq = page.getByRole('region', { name: 'Before you list' });
    await faq.getByText('When do I pay your fee?').click();
    await expect(faq.getByText(/at the notary’s signing; for a rental/)).toBeVisible();
    await expect(faq.getByText(/simple mandate is possible/)).toBeHidden();
    await expect(faq.getByRole('link', { name: 'All questions' })).toHaveAttribute(
      'href',
      '/en/faq',
    );
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('the form still sends', async ({ page }) => {
      await page.goto('/en/list-your-property');
      const form = page.getByRole('form', { name: 'Free valuation' });
      await form.getByText('Tangier', { exact: true }).click();
      await form.getByText('Villa', { exact: true }).click();
      await form.getByRole('textbox', { name: 'Living area (m²)' }).fill('300');
      await form.getByRole('textbox', { name: /^Address or area/ }).fill('Boubana');
      await form.getByRole('textbox', { name: 'Your name' }).fill('Omar');
      await form.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('0661234567');
      await form.getByText(/I agree that Riva contacts me/).click();
      await form.getByRole('button', { name: 'Ask for my valuation' }).click();
      await expect(page.getByRole('heading', { name: 'Thank you, Omar.' })).toBeVisible();
    });
  });

  test('the sitemap lists the page in every language', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const locale of locales) expect(sitemap).toContain(`/${locale}/list-your-property`);
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue, each offer shown`, async ({ page }) => {
      await page.goto(`/${locale}/list-your-property`);
      await expectNoSeriousAxeIssue(page);
      const switchButtons = page.locator('button[aria-pressed]');
      await switchButtons.last().click();
      await expect(switchButtons.last()).toHaveAttribute('aria-pressed', 'true');
      await expectNoSeriousAxeIssue(page);
    });

    for (const width of widths) {
      test(`/${locale} at ${width}px: no sideways scroll`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${locale}/list-your-property`);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});
