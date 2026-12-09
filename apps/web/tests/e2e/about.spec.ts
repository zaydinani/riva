import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const locales = ['en', 'fr', 'ar'] as const;
const widths = [360, 768, 1440] as const;

async function expectNoSeriousAxeIssue(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
}

test.describe('about page', () => {
  test('one H1, metadata, sections in order', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Homes in three cities, shown honestly',
    );
    await expect(page).toHaveTitle(/About Riva/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/en\/about$/);
    await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute(
      'href',
      /\/fr\/about$/,
    );
    const titles = await page
      .getByRole('main')
      .getByRole('heading', { level: 2 })
      .allTextContents();
    expect(titles.slice(0, 6)).toEqual([
      'Started on one street',
      'What we always do, and what we never do',
      'Four steps, one advisor',
      'Four people who know the street',
      'A few dates',
      'Our three offices',
    ]);
  });

  test('the hero shows four numbers and the timeline five dates', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page.getByRole('main').locator('dl').first().locator('dt')).toHaveCount(4);
    await expect(page.getByRole('main').locator('time')).toHaveText([
      '2017',
      '2019',
      '2021',
      '2023',
      '2026',
    ]);
  });

  test('the tabs switch between offers', async ({ page }) => {
    await page.goto('/en/about');
    const renting = page.getByRole('tab', { name: 'Renting' });
    await renting.click();
    await expect(renting).toHaveAttribute('aria-selected', 'true');
    const panel = page.getByRole('tabpanel');
    await expect(panel).toHaveCount(1);
    await expect(panel.getByRole('listitem')).toHaveCount(4);
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'Short stay' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  test('the footer leads to the team and to how we work', async ({ page }) => {
    await page.goto('/en');
    const agency = page.getByRole('contentinfo').getByRole('navigation', { name: 'Agency' });
    await agency.getByRole('link', { name: 'Meet the team' }).click();
    await expect(page).toHaveURL(/\/en\/about#team$/);
    await expect(page.locator('#team')).toBeInViewport();
    await page.goto('/en');
    await agency.getByRole('link', { name: 'How we work' }).click();
    await expect(page).toHaveURL(/\/en\/about#how-we-work$/);
    await expect(page.locator('#how-we-work')).toBeInViewport();
  });

  test('each team member can be messaged on WhatsApp, founder first', async ({ page }) => {
    await page.goto('/en/about');
    const team = page.locator('#team');
    await expect(team.getByRole('heading', { level: 3 })).toHaveText([
      'Yasmine El Amrani',
      'Omar Benali',
      'Salma Idrissi',
      'Karim Tahiri',
    ]);
    await expect(team.getByRole('link', { name: 'Message Omar on WhatsApp' })).toHaveAttribute(
      'href',
      /wa\.me\/\d+\?text=Hello%20Omar/,
    );
  });

  test('each office links to directions', async ({ page }) => {
    await page.goto('/fr/about');
    const directions = page.getByRole('link', { name: /^Itinéraire/ });
    await expect(directions).toHaveCount(3);
    await expect(directions.first()).toHaveAttribute('href', /google\.com\/maps\/search/);
    await expect(directions.first()).toHaveAttribute('target', '_blank');
  });

  test('the sitemap lists the page in every language', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const locale of locales) expect(sitemap).toContain(`/${locale}/about<`);
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue`, async ({ page }) => {
      await page.goto(`/${locale}/about`);
      await expectNoSeriousAxeIssue(page);
    });

    test(`/${locale}: no sideways scroll at any width`, async ({ page }) => {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${locale}/about`);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});
