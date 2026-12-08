import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const locales = ['en', 'fr', 'ar'] as const;
const cities = ['tangier', 'marrakech', 'casablanca'] as const;
const widths = [360, 768, 1440] as const;

async function expectNoSeriousAxeIssue(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
}

test.describe('city pages', () => {
  test('one H1, metadata, sections in order', async ({ page }) => {
    await page.goto('/en/cities/tangier');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Living in Tangier');
    await expect(page).toHaveTitle(/Living in Tangier/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/en\/cities\/tangier$/,
    );
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute(
      'href',
      /\/ar\/cities\/tangier$/,
    );
    const titles = await page
      .getByRole('main')
      .getByRole('heading', { level: 2 })
      .allTextContents();
    expect(titles).toEqual([
      'What Tangier is good for',
      'Homes in Tangier',
      'Getting around',
      'Who knows Tangier',
    ]);
  });

  test('the numbers and the honest note are shown', async ({ page }) => {
    await page.goto('/en/cities/marrakech');
    const numbers = page.getByLabel('Marrakech in numbers');
    await expect(numbers.locator('dt')).toHaveCount(4);
    await expect(page.getByText('Worth knowing')).toBeVisible();
    await expect(page.getByText(/Summer days pass 40/)).toBeVisible();
  });

  test('the switch moves between cities', async ({ page }) => {
    await page.goto('/en/cities/tangier');
    const cityNav = page.getByRole('navigation', { name: 'Cities' });
    await expect(cityNav.getByRole('link', { name: 'Tangier' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await cityNav.getByRole('link', { name: 'Casablanca' }).click();
    await expect(page).toHaveURL(/\/en\/cities\/casablanca$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Living in Casablanca');
  });

  test('homes are from the city and lead to the filtered Properties page', async ({ page }) => {
    await page.goto('/en/cities/casablanca');
    const homes = page.getByRole('region', { name: 'Homes in Casablanca' });
    const cards = homes.getByRole('listitem');
    expect(await cards.count()).toBeGreaterThan(0);
    expect(await cards.count()).toBeLessThanOrEqual(3);
    await homes.getByRole('link', { name: /^See all \d+ homes? in Casablanca$/ }).click();
    await expect(page).toHaveURL(/\/en\/properties\?city=casablanca$/);
  });

  test('each city shows its advisors, sales first', async ({ page }) => {
    await page.goto('/en/cities/casablanca');
    const advisors = page.getByRole('region', { name: 'Who knows Casablanca' });
    await expect(advisors.getByText('Sales in Casablanca')).toBeVisible();
    await expect(
      advisors.getByRole('link', { name: 'Message Yasmine on WhatsApp' }),
    ).toHaveAttribute('href', /wa\.me\/\d+\?text=Hello%20Yasmine/);
    await expect(advisors.getByText('Karim Tahiri')).toBeVisible();
    await page.goto('/en/cities/marrakech');
    await expect(page.getByText('Omar Benali')).toBeVisible();
  });

  test('the footer leads to each city', async ({ page }) => {
    await page.goto('/fr');
    const explore = page.getByRole('contentinfo').getByRole('navigation', { name: 'Explorer' });
    await explore.getByRole('link', { name: 'Marrakech' }).click();
    await expect(page).toHaveURL(/\/fr\/cities\/marrakech$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vivre à Marrakech');
  });

  test('an unknown city is a 404', async ({ page }) => {
    const response = await page.goto('/en/cities/rabat');
    expect(response?.status()).toBe(404);
  });

  test('the sitemap lists every city in every language', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const locale of locales) {
      for (const city of cities) expect(sitemap).toContain(`/${locale}/cities/${city}`);
    }
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue`, async ({ page }) => {
      await page.goto(`/${locale}/cities/tangier`);
      await expectNoSeriousAxeIssue(page);
    });

    for (const width of widths) {
      test(`/${locale} at ${width}px: no sideways scroll`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        for (const city of cities) {
          await page.goto(`/${locale}/cities/${city}`);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
          expect(overflow, city).toBeLessThanOrEqual(0);
        }
      });
    }
  }
});
