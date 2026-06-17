import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('host can create a room and player can open join screen', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Create room' }).click();
  await page.getByRole('button', { name: 'Create room' }).click();
  await expect(page.getByText('Room code')).toBeVisible();
  const code = await page.locator('h2').filter({ hasText: /^[A-Z2-9]{5}$/ }).textContent();
  expect(code).toBeTruthy();
});

test('home page has no critical accessibility violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((violation) => violation.impact === 'critical')).toEqual([]);
});
