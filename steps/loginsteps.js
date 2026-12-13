
import { test, expect } from '@playwright/test';
import { Login } from '../pom/Login.js';

import { createBdd } from "playwright-bdd";
import { getCsvData } from '../utils/csvHelper.js';

const { Given, When, Then } = createBdd();

Given('I am on the SuiteCRM login page', async ({ page }) => {
  const loginpage = new Login(page);
  await loginpage.launchApp();
});

When('I enter the username {string} and password {string} and click login button', async ({ page }, username, password) => {
  const loginpage = new Login(page);
  await loginpage.loginStandard(username, password);
});

Then('I should see the Home page', async ({ page }) => {
  const loginpage = new Login(page);
  await loginpage.verifyHomepageHeader();

});

When('I log in for test case {string}', async ({ page }, testCaseName) => {

  const data = getCsvData('login.csv', testCaseName);
  const loginpage = new Login(page);
  await loginpage.loginStandard(data.username, data.password);
});

Then('I should see the expected outcome for {string}', async ({ page }, testCaseName) => {

  const data = getCsvData('login.csv', testCaseName);
  const loginpage = new Login(page);

  if (data.expected_outcome === 'dashboard') {

    await loginpage.verifyHomepageHeader();
  } else {

    await loginpage.verifyLoginErrorMessage();

  }
});