import { test } from '@playwright/test';
import { InventoryPage } from '../pages/inventory-page';

test('2 : filter() with Product List', async ({ page }) => {
  // Login
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  const inventory = new InventoryPage(page);

  await inventory.expectOnInventoryPage();

  // Add Backpack  badge = 1
  await inventory.addToCartByName('Sauce Labs Backpack');
  await inventory.expectCartBadgeCount(1);

  // Add Bike Light  badge = 2
  await inventory.addToCartByName('Sauce Labs Bike Light');
  await inventory.expectCartBadgeCount(2);

  // Remove Backpack  badge = 1
  await inventory.removeFromCartByName('Sauce Labs Backpack');
  await inventory.expectCartBadgeCount(1);
});