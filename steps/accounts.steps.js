import { createBdd } from 'playwright-bdd';
import { Login } from '../pom/Login.js';
import { AccountsPage } from '../pom/Accounts.js';
import { getCSVTestData } from '../utils/csvReader.js';

const { Given, When, Then } = createBdd();
let accountData;

Given('user is on the SuiteCRM home page', async ({ page }) => {
    const loginPage = new Login(page);
    await loginPage.launchApp();
    await loginPage.loginStandard(
        process.env.CRM_USERNAME,
        process.env.CRM_PASSWORD
    );
    await loginPage.verifyHomepageHeader();    
});

When('user selects View Accounts from the Accounts menu', async ({ page }) => {
    const accountsPage = new AccountsPage(page);
    await accountsPage.clickAccountsDropdown();
    await accountsPage.clickViewAccounts();
});

Then('user should land on the Accounts list page', async ({ page }) => {
    const accountsPage = new AccountsPage(page);
    await accountsPage.verifyAccountsListDisplayed();
});

//Create Account
When('user selects Create Account from the Accounts menu', async ({page}) => {
    const accountsPage = new AccountsPage(page);
    await accountsPage.navigateToCreateAccount();
});

Then('user should land on the create account page', async ({page}) => {
    const accountsPage = new AccountsPage(page);
    await accountsPage.verifyCreateAccountPage();
});

When('user tries to create new account with {string} from the test data file',
    async ({ page }, testCaseName) => {

        accountData = getCSVTestData(
            'accounts.csv',
            testCaseName
        );
        const accountsPage = new AccountsPage(page);

        await accountsPage.enterAccountDetails(accountData);
        await accountsPage.saveAccount();
    }
);

Then('user should see error message as expected', async ({ page }) => {
    const accountsPage = new AccountsPage(page);
    await accountsPage.verifyMandatoryFieldError();
});

Then('user should see new account created and user lands on the account overview page',
    async ({ page }) => {
        const accountsPage = new AccountsPage(page);
        //await accountsPage.verifyAccountOverview();
        await accountsPage.verifyAccountOverview(
            accountData.account_name
        );
    }
);

// Search Account
When('the user searches for an account using {string} from the test data file',
    async ({ page }, testCaseName) => {

        const accountsPage = new AccountsPage(page);

        accountData = getCSVTestData('accounts.csv', testCaseName);

        await accountsPage.searchAccount(accountData.account_name);
    }
);

Then('the matching account should be displayed in the search results',
    async ({ page }) => {
        const accountsPage = new AccountsPage(page);
        await accountsPage.verifyAccountSearchResult(
            accountData.account_name
        );
    }
);

Then('no matching account should be displayed in the search results',
    async ({ page }) => {
        const accountsPage = new AccountsPage(page);
        await accountsPage.verifyNoAccountSearchResult(
            accountData.account_name
        );
    }
);

//Open Account
When('user opens the account using {string} from the test data file', async ({ page }, testCaseName) => {

    const accountData = getCSVTestData('accounts.csv', testCaseName);
    const accountsPage = new AccountsPage(page);
    await accountsPage.searchAccount(accountData.account_name);
    await accountsPage.verifyAccountSearchResult(accountData.account_name);
    await accountsPage.openAccountDetails(accountData.account_name);
});

Then('account overview page should be displayed with correct account details for {string}', async ({ page }, testCaseName) => {

    const accountData = getCSVTestData('accounts.csv', testCaseName);
    const accountsPage = new AccountsPage(page);
    await accountsPage.verifyAccountOverview(accountData.account_name);
});