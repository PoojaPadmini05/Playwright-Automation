import {test, expect} from '@playwright/test';

test('Demo Login', async({page}) =>{
    await page.goto('https://demo.applitools.com/');
    await page.pause();
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('username');
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('password');
    await page.getByRole('link', { name: 'Sign in' }).click();
})