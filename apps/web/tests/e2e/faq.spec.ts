import { expect, test } from '@playwright/test';
import { expectNoSeriousAxeIssue, expectNoSidewaysScroll, expectPageBasics } from './helpers';
import { locales } from './locales';

test.describe('faq page', () => {
  test('one H1, metadata, four groups in order', async ({ page }) => {
    await page.goto('/en/faq');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Questions, answered');
    await expect(page).toHaveTitle(/Questions about buying, renting and short stays/);
    await expectPageBasics(page, '/faq');
    const titles = await page
      .getByRole('main')
      .getByRole('heading', { level: 2 })
      .allTextContents();
    expect(titles.slice(0, 4)).toEqual(['Buying', 'Renting', 'Short stays', 'Owners']);
  });

  test('the group links jump to their anchors', async ({ page }) => {
    await page.goto('/en/faq');
    await page
      .getByRole('navigation', { name: 'Question groups' })
      .getByRole('link', { name: /^Owners/ })
      .click();
    await expect(page).toHaveURL(/\/en\/faq#owners$/);
    await expect(page.locator('#owners')).toBeInViewport();
  });

  test('a question opens its answer', async ({ page }) => {
    await page.goto('/en/faq');
    const question = page.getByText('What fees do I pay when buying?');
    await question.click();
    await expect(question.locator('xpath=ancestor::details[1]')).toHaveAttribute('open', '');
  });

  test('the FAQPage JSON-LD lists every question', async ({ page }) => {
    await page.goto('/en/faq');
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const faq = blocks.map((text) => JSON.parse(text)).find((data) => data['@type'] === 'FAQPage');
    expect(faq).toBeDefined();
    const questions = await page.locator('main details').count();
    expect(faq.mainEntity).toHaveLength(questions);
    expect(faq.mainEntity[0]['@type']).toBe('Question');
    expect(faq.mainEntity[0].acceptedAnswer.text.length).toBeGreaterThan(10);
  });

  test('the end band leads to WhatsApp and Find me a home', async ({ page }) => {
    await page.goto('/en/faq');
    await expect(page.getByRole('link', { name: 'Ask on WhatsApp' })).toHaveAttribute(
      'href',
      /wa\.me/,
    );
    await page.getByRole('main').getByRole('link', { name: 'Find me a home' }).click();
    await expect(page).toHaveURL(/\/en\/find-a-home$/);
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue, with an answer open`, async ({ page }) => {
      await page.goto(`/${locale}/faq`);
      await page.locator('main summary').first().click();
      await expectNoSeriousAxeIssue(page);
    });

    test(`/${locale}: no sideways scroll at any width`, async ({ page }) => {
      await expectNoSidewaysScroll(page, `/${locale}/faq`);
    });
  }
});
