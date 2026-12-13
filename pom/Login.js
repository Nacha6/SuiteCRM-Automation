import { test, expect } from '@playwright/test';
export class Login {


  constructor(page) {
    this.page = page;
    this.usernametxt = page.getByRole('textbox', { name: 'Username' });
    this.passwordtxt = page.getByRole('textbox', { name: 'Password' });
    this.btnDashboard = page.locator('iframe').contentFrame().getByRole('link', { name: 'SUITECRM DASHBOARD' });

    this.loginBtn = page.getByRole('button', { name: 'Log In' });
    this.invalidCreds = page.getByText('Login credentials incorrect, please try again.');
    this.rateLimited = page.getByText('Too many failed login attempts, please try again later.');
  }

  async launchApp() {
    await this.page.goto(process.env.BASE_URL);
  }

  async loginStandard(username, password) {
    await this.usernametxt.fill(username)
    await this.passwordtxt.fill(password)
    await this.loginBtn.click()
  }
  async verifyHomepageHeader() {
    await expect(this.page).toHaveURL(process.env.HOME_URL);
    await expect(this.btnDashboard).toBeVisible();

  }
  async verifyLoginErrorMessage() {
    await expect(this.invalidCreds.or(this.rateLimited)).toBeVisible();
  }

  /*async loginError() {
    await this.usernametxt.fill('locked_out_user')
    await this.passwordtxt.fill('secret_sauce')
    await this.loginBtn.click()
  }*/
}