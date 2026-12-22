import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export const widths = [360, 768, 1440] as const;

export async function expectNoSeriousAxeIssue(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
}

/** Visits the page at each width and fails on any sideways scroll. */
export async function expectNoSidewaysScroll(page: Page, path: string) {
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
  }
}

/** One H1, a canonical on the page itself and a French alternate. */
export async function expectPageBasics(page: Page, path: string) {
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    new RegExp(`/en${path}$`),
  );
  await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute(
    'href',
    new RegExp(`/fr${path}$`),
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
}

/** The anti-bot timing check needs a form that was opened more than a moment ago. */
export async function backdateForm(page: Page) {
  await page.evaluate(() => {
    for (const input of document.querySelectorAll<HTMLInputElement>('input[name="startedAt"]')) {
      input.value = '1';
    }
  });
}
