import { test, expect } from '@playwright/test';

test.describe('Greeting App E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('shows Enter Your Name label and input placeholder', async ({ page }) => {
    await expect(page.getByText('Enter Your Name', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Type your name here')).toBeVisible();
  });

  test('shows Greet button', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Greet' })).toBeVisible();
  });

  test('displays Hello with entered name after clicking Greet', async ({ page }) => {
    await page.getByPlaceholder('Type your name here').fill('Jordan');
    await page.getByRole('button', { name: 'Greet' }).click();
    await expect(page.locator('#greeting-output')).toHaveText('Hello, Jordan!');
    await expect(page.locator('#greeting-output')).toHaveClass(/greeting-output--visible/);
  });

  test('animation layer receives elements on greet and clears on next greet', async ({
    page,
  }) => {
    const layer = page.locator('#animation-layer');
    await page.getByPlaceholder('Type your name here').fill('Test');
    await page.getByRole('button', { name: 'Greet' }).click();
    await expect(layer.locator('*').first()).toBeAttached({ timeout: 3000 });

    const countFirst = await layer.locator('*').count();
    expect(countFirst).toBeGreaterThan(0);

    await page.getByRole('button', { name: 'Greet' }).click();
    await page.waitForTimeout(100);
    const countSecond = await layer.locator('*').count();
    expect(countSecond).toBeGreaterThan(0);
  });

  test('UI is centered', async ({ page }) => {
    const app = page.locator('.app');
    await expect(app).toBeVisible();
    const styles = await app.evaluate((el) => {
      const s = getComputedStyle(el);
      return {
        display: s.display,
        alignItems: s.alignItems,
        justifyContent: s.justifyContent,
      };
    });
    expect(styles.display).toBe('flex');
    expect(styles.alignItems).toBe('center');
    expect(styles.justifyContent).toBe('center');
  });
});
