import { test, expect } from '@playwright/test';
export class Login {


  constructor(page) {
    this.page = page;
    this.usernametxt = page.getByRole('textbox', { name: 'Username' });
    this.passwordtxt = page.getByRole('textbox', { name: 'Password' });
    this.btnDashboard = page.locator('iframe').contentFrame().getByRole('link', { name: 'SUITECRM DASHBOARD' });
  
    
   // await expect(page.locator('iframe').contentFrame().getByRole('link', { name: 'SUITECRM DASHBOARD' })).toBeVisible();
    this.loginBtn = page.getByRole('button', { name: 'Log In' });
  }

  async launchApp() {
    await this.page.goto('https://suite8demo.suiteondemand.com/');
  }
  

  async loginStandard(username, password) {
    await this.usernametxt.fill(username)
    await this.passwordtxt.fill(password)
    await this.loginBtn.click()
  }


  async verifyHomepageHeader()
  {
    
   await expect(this.page).toHaveURL('https://suite8demo.suiteondemand.com/#/home');
   await expect(this.btnDashboard).toBeVisible();
   
    
    
  }
  /*async loginError() {
    await this.usernametxt.fill('locked_out_user')
    await this.passwordtxt.fill('secret_sauce')
    await this.loginBtn.click()
  }*/
}