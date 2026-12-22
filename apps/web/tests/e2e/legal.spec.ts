import { expect, test } from '@playwright/test';
import { legalDocs } from '../../src/config/legal';
import {
  backdateForm,
  expectNoSeriousAxeIssue,
  expectNoSidewaysScroll,
  expectPageBasics,
} from './helpers';
import { locales } from './locales';

test.describe('legal pages', () => {
  test('every document has one H1, metadata and no text left to fill in', async ({ page }) => {
    for (const doc of legalDocs) {
      await page.goto(`/en/legal/${doc.slug}`);
      await expectPageBasics(page, `/legal/${doc.slug}`);
      await expect(page.locator('main')).not.toContainText(/\[[^\]]+\]|template/i);
      await expect(page.locator('main ol > li h2')).toHaveCount(doc.sections.length);
    }
  });

  test('the switch moves between documents and marks the current one', async ({ page }) => {
    await page.goto('/en/legal/privacy');
    const documents = page.getByRole('navigation', { name: 'Legal documents' });
    await expect(documents.getByRole('link')).toHaveCount(legalDocs.length + 1);
    await expect(documents.locator('[aria-current="page"]')).toHaveAttribute(
      'href',
      '/en/legal/privacy',
    );
    await documents.getByRole('link', { name: 'Data request' }).click();
    await expect(page).toHaveURL(/\/en\/legal\/data-request$/);
    await expect(documents.locator('[aria-current="page"]')).toHaveText('Data request');
  });

  test('the contents list jumps to each section', async ({ page }) => {
    await page.goto('/en/legal/terms');
    const contents = page.getByRole('navigation', { name: 'On this page' });
    await contents.getByRole('link').last().click();
    await expect(page).toHaveURL(/#terms-law$/);
    await expect(page.locator('#terms-law')).toBeInViewport();
  });

  test('an unknown document answers 404', async ({ page }) => {
    const response = await page.goto('/en/legal/no-such-document');
    expect(response?.status()).toBe(404);
  });

  test('the data request form checks, then confirms', async ({ page }) => {
    await page.goto('/en/legal/privacy');
    await page.getByRole('link', { name: 'Make a data request' }).click();
    await expect(page).toHaveURL(/\/en\/legal\/data-request$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ask about your data');
    const form = page.getByRole('form', { name: 'Data request' });
    await form.getByRole('button', { name: 'Send the request' }).click();
    await expect(form.getByText('Choose what you would like.')).toBeVisible();
    await expect(form.getByText('Check the email address.')).toBeVisible();
    await expectNoSeriousAxeIssue(page);

    await form.getByText('Correct my data', { exact: true }).click();
    await form.getByRole('textbox', { name: 'Your name' }).fill('Omar Benali');
    await form.getByRole('textbox', { name: /^Email/ }).fill('omar@mail.ma');
    await backdateForm(page);
    await form.getByRole('button', { name: 'Send the request' }).click();
    await expect(page.getByRole('heading', { name: 'Request received.' })).toBeVisible();
  });

  test('the sitemap lists every legal page in every language', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const locale of locales) {
      for (const doc of legalDocs) expect(sitemap).toContain(`/${locale}/legal/${doc.slug}<`);
      expect(sitemap).toContain(`/${locale}/legal/data-request<`);
    }
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue on a document and the form`, async ({ page }) => {
      await page.goto(`/${locale}/legal/stay-terms`);
      await expectNoSeriousAxeIssue(page);
      await page.goto(`/${locale}/legal/data-request`);
      await expectNoSeriousAxeIssue(page);
    });

    test(`/${locale}: no sideways scroll at any width`, async ({ page }) => {
      await expectNoSidewaysScroll(page, `/${locale}/legal/privacy`);
      await expectNoSidewaysScroll(page, `/${locale}/legal/data-request`);
    });
  }
});
