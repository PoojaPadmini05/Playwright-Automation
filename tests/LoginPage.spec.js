import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/login';
import { LeftMenu } from '../pages/leftMenu';



test('Secure Bank Login Page', async({page})=>{

  const login = new LoginPage(page)
 await login.launchLoginPage()
  await login.doLogin('standard_user', 'bank_sauce')
  await expect(page).toHaveURL('https://qaplayground.com/bank/dashboard');
 
const leftmenu = new LeftMenu(page)
  await leftmenu.actionMenuItems()
  // await 
  //   await page.goto('https://qaplayground.com/bank/login'); 

  // await page.getByTestId('login-username-input').fill('standard_user');
  // await page.getByTestId('login-password-input').fill('bank_sauce');
  // await page.getByRole('button', { name: 'Show password' }).click();
  // await page.getByTestId('login-submit-btn').click();
 
})
