// @ts-check
require('dotenv').config();
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


test.describe('Login tests', {
  tag: '@login',
}, () => {
  test('Login passed', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goTo('/login');
    await loginPage.auth(String(process.env.USER), `${process.env.PASS}`);
    await loginPage.getMessageAfterLogin('You logged into a secure area!');
  })

  test('Login failed', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goTo('/login');
    await loginPage.auth(String(process.env.USER), 'wrongpassword');
    await loginPage.getMessageAfterLogin('Your password is invalid!');
  })
})
