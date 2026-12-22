import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { locales, servesArabic } from './locales';
const widths = [360, 768, 1440] as const;

test.describe('component kit', () => {
  for (const locale of locales) {
    test(`/${locale}/kit: one heading, not indexed, no serious axe issue`, async ({ page }) => {
      await page.goto(`/${locale}/kit`);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);

      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    });

    for (const width of widths) {
      test(`/${locale}/kit at ${width}px never scrolls sideways`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${locale}/kit`);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }

  test('segmented control, chips and switch respond', async ({ page }) => {
    await page.goto('/en/kit');
    const modes = page.getByRole('group', { name: 'Buy, rent or stay' }).first();
    await modes.getByRole('button', { name: /Rent/ }).click();
    await expect(modes.getByRole('button', { name: /Rent/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(modes.getByRole('button', { name: /All/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    await page.getByRole('button', { name: 'Marrakech' }).click();
    await expect(page.getByRole('button', { name: 'Marrakech' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await page.getByRole('button', { name: 'Remove filter: Villa' }).click();
    await expect(page.getByRole('button', { name: 'Remove filter: Villa' })).toHaveCount(0);

    const toggle = page.getByRole('switch', { name: 'Hide homes under offer' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
  });

  test('tabs follow the reading direction with the arrow keys', async ({ page }) => {
    test.skip(!servesArabic, 'Arabic is switched off');
    await page.goto('/ar/kit');
    const tabs = page.getByRole('tab');
    await tabs.first().focus();
    // On /ar the next tab is to the left.
    await page.keyboard.press('ArrowLeft');
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  });

  test('accordion opens one answer at a time', async ({ page }) => {
    await page.goto('/en/kit');
    await page.getByText('Can I visit before I arrive in Morocco?').click();
    await expect(page.locator('details[open]')).toHaveCount(1);
    await expect(page.locator('details[open]')).toHaveAttribute('id', 'kit-faq-2');
  });
});
