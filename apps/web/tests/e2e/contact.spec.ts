import { expect, test } from '@playwright/test';
import {
  backdateForm,
  expectNoSeriousAxeIssue,
  expectNoSidewaysScroll,
  expectPageBasics,
} from './helpers';
import { locales } from './locales';

test.describe('contact page', () => {
  test('one H1, metadata, the ways in and the offices', async ({ page }) => {
    await page.goto('/en/contact');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Talk to a person');
    await expect(page).toHaveTitle(/Contact Riva/);
    await expectPageBasics(page, '/contact');
    const channels = page.getByRole('list', { name: 'Ways to reach us' });
    await expect(channels.getByRole('link')).toHaveCount(3);
    await expect(channels.getByRole('link').first()).toHaveAttribute('href', /wa\.me/);
    await expect(
      page.getByRole('link', { name: 'Message the Marrakech office on WhatsApp' }),
    ).toHaveAttribute('href', /wa\.me\/\d+\?text=/);
    await expect(
      page.getByRole('list', { name: 'Between our cities' }).getByRole('listitem'),
    ).toHaveCount(3);
  });

  test('the form lists what needs a look, then thanks the person', async ({ page }) => {
    await page.goto('/en/contact');
    const form = page.getByRole('form', { name: 'Send us a message' });
    await form.getByRole('button', { name: 'Send the message' }).click();
    await expect(form.getByText('Some answers need a look before we can send.')).toBeVisible();
    await expect(form.getByText('Choose what it is about.')).toBeVisible();
    await expectNoSeriousAxeIssue(page);

    await form.getByText('Buying', { exact: true }).click();
    await expect(form.getByText('Choose what it is about.')).toBeHidden();
    await form.getByRole('textbox', { name: 'Your name' }).fill('Leila');
    await form.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('+212 661 234 567');
    await form.getByText('Tangier', { exact: true }).click();
    await form
      .getByRole('textbox', { name: 'Your message' })
      .fill('Do you have a flat near the port?');
    await form.getByText(/I agree that Riva uses these details/).click();
    await backdateForm(page);
    await form.getByRole('button', { name: 'Send the message' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you, Leila.' })).toBeVisible();
  });

  test('an answer by email needs an email address', async ({ page }) => {
    await page.goto('/en/contact');
    const form = page.getByRole('form', { name: 'Send us a message' });
    await form.getByRole('radio', { name: 'Email' }).check();
    await form.getByRole('button', { name: 'Send the message' }).click();
    await expect(form.getByText('Add your email, so we can answer by email.')).toBeVisible();
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('the form still sends', async ({ page }) => {
      await page.goto('/en/contact');
      const form = page.getByRole('form', { name: 'Send us a message' });
      await form.getByText('Selling or renting out', { exact: true }).click();
      await form.getByRole('textbox', { name: 'Your name' }).fill('Omar');
      await form.getByRole('textbox', { name: 'Phone or WhatsApp' }).fill('0661234567');
      await form
        .getByRole('textbox', { name: 'Your message' })
        .fill('I would like to sell my riad.');
      await form.getByText(/I agree that Riva uses these details/).click();
      await form.getByRole('button', { name: 'Send the message' }).click();
      await expect(page.getByRole('heading', { name: 'Thank you, Omar.' })).toBeVisible();
    });
  });

  for (const locale of locales) {
    test(`/${locale}: no serious axe issue`, async ({ page }) => {
      await page.goto(`/${locale}/contact`);
      await expectNoSeriousAxeIssue(page);
    });

    test(`/${locale}: no sideways scroll at any width`, async ({ page }) => {
      await expectNoSidewaysScroll(page, `/${locale}/contact`);
    });
  }
});
