import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the setup page loads with one heading and no serious accessibility issues', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Riva');

  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical',
  );
  expect(serious).toEqual([]);
});
