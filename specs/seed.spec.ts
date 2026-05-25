
import { test, expect } from '@playwright/test';
// @ts-ignore
const { LoginPage } = require('../pageobjects/LoginPage');
// @ts-ignore
const config: { baseUrl: string; username: string; password: string } = require('../config');

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    // Login using POM
    const loginPage = new LoginPage(page);
    await loginPage.goto(config.baseUrl);
    await loginPage.login(config.username, config.password);
    // Add further steps after login if needed
  });
});
