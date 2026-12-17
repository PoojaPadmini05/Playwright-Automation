import { test, expect } from '@playwright/test';
const LoginPage = require('./tests/pages/loginpage.js');const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Bank demo app preview Bank' }).click();
  const page1 = await page1Promise;
const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Bank demo app preview Bank' }).click();
  const page1 = await page1Promise;

test('Validate Accounts Section', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.login(
        'standard_user',
        'bank_sauce'
    );

    await page.getByText('Accounts').click();

    await expect(page).toHaveURL(/accounts/);
});
