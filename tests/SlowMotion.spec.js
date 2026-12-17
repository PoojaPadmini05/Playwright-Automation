import {test, expect, chromium} from '@playwright/test';
test('Slow Motion video recoding', async()=>{
     const browser = await chromium.launch({
        slowMo:500,
        headless: false
    });
    const context = await browser.newContext({
        recordVideo:{
            dir:'videos/',
            size:{width:600,height:400}
        }
    });

    const page = await context.newPage();
     await page.goto('https://demo.applitools.com/');
 
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('username');
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('password');
    await page.getByRole('link', { name: 'Sign in' }).click();  

    await context.close();
});