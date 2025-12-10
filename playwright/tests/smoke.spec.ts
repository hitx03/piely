import { test, expect } from '@playwright/test';

test('home page renders hero copy', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /founder co-pilot/i })).toBeVisible();
});
