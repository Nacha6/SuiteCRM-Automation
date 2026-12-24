import { Cases } from '../pom/Cases.js';
import { Login } from '../pom/Login.js';
import { Home } from '../pom/Homepage.js';
import { createBdd } from 'playwright-bdd';

const logger = require('../logger/logger.js');

const { Given, When, Then } = createBdd();

Given('user is on SuiteCRM Home page', async ({ page }) => {
    const login = new Login(page);

    await login.launchApp();
    await login.loginStandard(
        process.env.CRM_USERNAME,
        process.env.CRM_PASSWORD
    );
    await login.verifyHomepageHeader();
});

When('user selects Cases from the More menu', async ({ page }) => {
    const homepage = new Home(page);

    await homepage.clickCases();
});

Then('user should land on the Cases page', async ({ page }) => {
    const cases  = new Cases(page);
    await cases.verifyCasesPage();
});