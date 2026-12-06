import { expect, test } from '@playwright/test';
import { AuthPage } from '../pages/auth-page.js';

test.describe('auth', () => {
  test('ログインしてカレンダーを表示しログアウトできる', async ({ page }) => {
    const authPage = new AuthPage(page);

    await page.goto('/');

    const appShell = await authPage.loginAsPlaywright();

    await expect(
      page.getByRole('heading', { name: "playwright's Pawth" }),
    ).toBeVisible();

    await expect(
      page.getByText('YOUR DAILY PAWTH', { exact: true }),
    ).toBeVisible();

    await expect(page.locator('.calendar-days-grid')).toBeVisible();

    await expect(page.getByText('非公開です。')).toHaveCount(0);

    await appShell.logout();
  });
});
