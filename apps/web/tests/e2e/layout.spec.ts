import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

import { locales, servesArabic } from './locales';
const widths = [360, 768, 1440] as const;

async function seriousAxeIssues(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  return results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
}

test.describe('site frame', () => {
  test('the skip link is the first stop and jumps to the content', async ({ page }) => {
    await page.goto('/en');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.locator('main#main')).toBeFocused();
  });

  test('the keyboard reaches the whole header in order at 1440px', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en');
    const expected = [
      'Skip to content',
      'Riva — home',
      'Buy',
      'Rent',
      'Short stays',
      'About',
      'List your property',
      'Talk to an advisor',
    ];
    for (const name of expected) {
      await page.keyboard.press('Tab');
      const focused = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        return element?.getAttribute('aria-label') ?? element?.innerText.replace(/\s+/g, ' ');
      });
      expect(focused?.trim()).toBe(name);
    }
  });

  test('the language switch keeps the page', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/kit');
    // Desktop: the language links are in the footer (not in the header).
    await page
      .getByRole('contentinfo')
      .getByRole('link', { name: /Français/ })
      .click();
    await expect(page).toHaveURL(/\/fr\/kit$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    const arabic = page.getByRole('contentinfo').getByRole('link', { name: /العربية/ });
    if (!servesArabic) {
      await expect(arabic).toHaveCount(0);
      return;
    }
    await arabic.click();
    await expect(page).toHaveURL(/\/ar\/kit$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  });

  test('the phone menu traps focus, closes with Escape and gives focus back', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 760 });
    await page.goto('/en');
    const toggle = page.getByRole('button', { name: 'Menu', exact: true });
    await expect(page.getByRole('banner').getByRole('link', { name: 'Buy' })).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = page.getByRole('dialog', { name: 'Menu' });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole('button', { name: 'Close the menu' })).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe(
      'hidden',
    );

    // Tabbing never leaves the panel.
    for (let step = 0; step < 15; step += 1) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(
        () =>
          !!document.activeElement?.closest('dialog') || document.activeElement === document.body,
      );
      expect(inside).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('picking a language in the phone menu opens that page and closes the menu', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 760 });
    await page.goto('/en/kit');
    await page.getByRole('banner').getByRole('button', { name: 'Menu', exact: true }).click();
    await page
      .getByRole('dialog')
      .getByRole('link', { name: /Français/ })
      .click();
    await expect(page).toHaveURL(/\/fr\/kit$/);
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('the WhatsApp button sits on the end side in both directions', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 900 });
    const sides = [
      ['en', 'right'],
      ['ar', 'left'],
    ] as const;
    for (const [locale, side] of sides.filter(([locale]) => locale !== 'ar' || servesArabic)) {
      await page.goto(`/${locale}`);
      const box = await page
        .getByRole('link', {
          name: locale === 'en' ? 'Message an advisor on WhatsApp' : 'راسل مستشارًا على واتساب',
        })
        .last()
        .boundingBox();
      expect(box).not.toBeNull();
      if (side === 'right') expect(box!.x).toBeGreaterThan(600);
      else expect(box!.x).toBeLessThan(100);
    }
  });

  for (const locale of locales) {
    test(`/${locale}: header, footer and menu have no serious axe issue`, async ({ page }) => {
      await page.goto(`/${locale}`);
      expect(await seriousAxeIssues(page)).toEqual([]);

      await page.setViewportSize({ width: 360, height: 760 });
      await page.getByRole('button', { expanded: false }).first().click();
      await expect(page.getByRole('dialog')).toBeVisible();
      expect(await seriousAxeIssues(page)).toEqual([]);
    });

    for (const width of widths) {
      test(`/${locale} at ${width}px never scrolls sideways`, async ({ page }) => {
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

test.describe('cookie notice', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('asks once, is accessible, and remembers the answer', async ({ page }) => {
    await page.goto('/fr');
    const notice = page.getByRole('region', { name: 'Cookies' });
    await expect(notice).toBeVisible();
    expect(await seriousAxeIssues(page)).toEqual([]);

    await notice.getByRole('button', { name: 'Refuser' }).click();
    await expect(notice).toBeHidden();
    await page.reload();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.getByRole('region', { name: 'Cookies' })).toBeHidden();
  });
});

test.describe('page changes with smooth scrolling', () => {
  // Smooth scrolling is only on without reduced motion: the case visitors see.
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('a link clicked at the bottom of a page opens the next page at its very top', async ({
    page,
  }) => {
    await page.goto('/en/about');
    for (const path of ['/en/faq', '/en/cities/tangier', '/en/legal/privacy', '/en/about']) {
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight }));
      await page.locator(`footer a[href="${path}"]`).first().click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator('h1')).toBeVisible();
      // Let any scroll finish, then the page must be at 0, not one header height lower.
      await page.waitForTimeout(1500);
      expect(await page.evaluate(() => Math.round(window.scrollY))).toBe(0);
    }
  });
});
