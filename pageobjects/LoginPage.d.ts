declare module '../pageobjects/LoginPage' {
  import { Page } from '@playwright/test';
  export class LoginPage {
    constructor(page: Page);
    goto(url: string): Promise<void>;
    login(username: string, password: string): Promise<void>;
  }
}
