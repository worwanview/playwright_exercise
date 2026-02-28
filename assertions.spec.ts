import { test, expect } from '@playwright/test';

test('Practice various assertions', async ({ page }) => {
  // Login ด้วย password ผิด 
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('wrong_password');
  await page.locator('[data-test="login-button"]').click();


  const errorMessage = page.locator('[data-test="error"]');
  const usernameInput = page.locator('[data-test="username"]');

  // Assert ว่า Error message แสดง
  await expect(errorMessage).toBeVisible();

  // Assert ว่า Error message มีข้อความ "do not match"
  await expect(errorMessage).toContainText('do not match');

  // Assert ว่า Username field มี class error (กรอบแดง) 
  await expect(usernameInput).toHaveClass(/error/);

  // กดปุ่ม X ปิด error
  await page.locator('.error-button').click();

  // Assert ว่า Error message ไม่แสดง
  await expect(errorMessage).not.toBeVisible();

  // Login ให้ถูกต้อง 
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory\.html/);
});