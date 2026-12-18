import { expect, test } from '@playwright/test';

test('frontend renders the feed shell without service credentials', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main')).toBeVisible();
  await expect(page.locator('body')).toContainText('Đăng nhập');
});
