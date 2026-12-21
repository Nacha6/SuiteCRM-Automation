import { test, expect } from '@playwright/test';
const logger = require('../logger/logger.js');
export class Login {


  constructor(page) {
    this.page = page;
    this.usernametxt = page.getByRole('textbox', { name: 'Username' });
    this.passwordtxt = page.getByRole('textbox', { name: 'Password' });
    this.btnDashboard = page.locator('iframe').contentFrame().getByRole('link', { name: 'SUITECRM DASHBOARD' });
    this.loginBtn = page.getByRole('button', { name: 'Log In' });
    this.errorMessage = page.getByText('Login credentials incorrect,');
    this.emptyUsername = page.getByText('Missing required field').first();
    this.emptyPassword = page.getByText('Missing required field').nth(1);



  }

  async launchApp() {
    logger.info('Launching SuiteCRM Application');
    // await this.page.goto('/');
    await this.page.goto(process.env.BASE_URL);
  }
  async verifyHomepageHeader() {
    await expect(this.page).toHaveURL(process.env.HOME_URL);
    await expect(this.btnDashboard).toBeVisible();

  }
  /*async loginStandard(username,password)
   {
    logger.info('Entering Username and Password');
    await this.usernametxt.fill(username);
    await this.passwordtxt.fill(password);
    await this.loginBtn.click();
    logger.info('Login button clicked successfully');
  }*/


  async loginStandard(username, password) {
    logger.info('Entering Username and Password');
    //await this.usernametxt.fill(process.env.CRM_USERNAME);
    await this.usernametxt.fill(username);

    // await this.passwordtxt.fill(process.env.CRM_PASSWORD);
    await this.passwordtxt.fill(password);
    await this.loginBtn.click();
    logger.info('Login button clicked successfully');
    await this.page.waitForTimeout(3000);
  }

  async verifyErrorMessage(expectedMessage) {

    const errorMessage = this.page.getByText(
      expectedMessage,
      { exact: false }
    );

    await expect(errorMessage).toBeVisible();
  }

  async verifyEmptyCredentialsErrors(expectedMessage) {

    await expect(this.emptyUsername).toHaveText(expectedMessage);

    await expect(this.emptyPassword).toHaveText(expectedMessage);
  }

  async verifyHomepageHeader() {
    logger.info('Landing on Home Page');
    //await expect(this.page).toHaveURL('https://suite8demo.suiteondemand.com/#/home');

     // Wait for SuiteCRM's Angular router to update the URL to home page
        await this.page.waitForURL(process.env.HOMEPAGE_URL, { waitUntil: 'commit' });
        await expect(this.page).toHaveURL(process.env.HOMEPAGE_URL);

    await expect(this.btnDashboard).toBeVisible();



  }


}

