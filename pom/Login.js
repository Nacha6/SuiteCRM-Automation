import { test, expect } from '@playwright/test';
const logger = require('../logger/logger.js');
export class Login 
{


  constructor(page) 
  {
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
    await this.page.goto(process.env.BASE_URL);
  }
  async verifyHomepageHeader() {
    await expect(this.page).toHaveURL(process.env.HOMEPAGE_URL);
    //await expect(this.page).toHaveURL(/#\/home\/?/, {
      //  timeout: 10000
   // });
    //await expect(this.btnDashboard).toBeVisible();
     //await expect(this.btnDashboard).toBeVisible({
      //  timeout: 10000
   // });

  }
  async loginStandard(username,password)
   {
    logger.info('Entering Username and Password');
    await this.usernametxt.fill(username);
    await this.passwordtxt.fill(password);
    await this.loginBtn.click();
    logger.info('Login button clicked successfully');
 //await expect(this.page).toHaveURL(/#\/home\/?/, {
      //  timeout: 20000
   // });

    logger.info('Login successful - Landing on Home Page');
   // await this.page.waitForTimeout(15000);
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

  }







