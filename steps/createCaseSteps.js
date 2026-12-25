import { Login } from '../pom/Login.js';
import { Cases } from '../pom/Cases.js';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

// Navigate to Cases page
Given('user is on Cases page', async ({ page }) => {

    const login = new Login(page);

    await login.launchApp();

    await login.loginStandard(
        process.env.CRM_USERNAME,
        process.env.CRM_PASSWORD
    );

    await login.verifyHomepageHeader();

    const cases = new Cases(page);

    await cases.navigateToCases();
    await cases.verifyCasesPage();
});

// Open Create Case, enter details and save
When('user clicks on Create Case and enter details and clicks Save button',
    async ({ page }) => {

        const cases = new Cases(page);

        await cases.navigateToCreateCase();
        await cases.enterCaseDetails();
        await cases.clickSave();
    }
);

// Verify Case creation
Then('user should see the Case created successfully',
    async ({ page }) => {

        const cases = new Cases(page);

        await cases.verifyCaseCreated();
    }
);