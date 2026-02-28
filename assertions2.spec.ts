import { test, expect } from '@playwright/test';

test('Practice various assertions', async ({ page }) => {
  // Login ด้วย password ผิด 
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('wrong_password');
  await page.locator('[data-test="login-button"]').click();
  // Sort สินค้า Price Low → High ──
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // Assert ว่าสินค้าแรกมีราคา $7.99 ──
  const firstItemPrice = page
    .locator('.inventory_item')
    .first()
    .locator('.inventory_item_price');

  await expect(firstItemPrice).toHaveText('$7.99');
});