import { expect } from '@playwright/test';
import logger from '../logger/logger.js';
export class AccountsPage {

    constructor(page) {
        this.page = page;
        this.accountsDropdown = page.locator('a').filter({ hasText: /^Accounts$/ });
        this.viewAccountsOption = page.getByRole('link', { name: 'View Accounts' });
        this.accountsList = page.locator('scrm-list-container table');

        this.createAccountOption = page.getByRole('link', { name: 'Create Account' });
        this.accountName = page.getByRole('textbox').nth(1);
        this.website = page.getByRole('textbox').nth(2);
        this.phone = page.getByRole('textbox').nth(3);
        this.description = page.locator('textarea').nth(2);

        this.missingFieldErrorMsg = page.getByText('Missing required field: Name');

        this.saveButton = page.getByRole('button', {name: 'Save'});
        this.overviewTab = page.getByRole('tab', {name: 'OVERVIEW'});   

    }

    async clickAccountsDropdown() {
        await this.accountsDropdown.click();
        logger.info('Accounts Dropdown is clicked successfully');
    }

    async clickViewAccounts() {
        await this.viewAccountsOption.click();
        logger.info('View Account Option is clicked');
    }

    async verifyAccountsListDisplayed() {
        await expect(this.accountsList).toBeVisible();
        logger.info('Accounts list is visible');
    }

    //Create Account
     async navigateToCreateAccount() {
        await this.clickAccountsDropdown();
        await this.createAccountOption.click();
        logger.info('CreateAccountOption is clicked');
    }

    async verifyCreateAccountPage() {
        await expect(this.page.getByText('Create', { exact: true })).toBeVisible();
        logger.info('CreateAccount Form is displayed');
    }

    async enterAccountDetails(accountData) {
        if (accountData.account_name) {
            await this.accountName.fill(accountData.account_name);
        }

        if (accountData.website) {
            await this.website.fill(accountData.website);
        }

        if (accountData.phone) {
            await this.phone.fill(accountData.phone);
        }

        if (accountData.description) {
            await this.description.fill(accountData.description);
        }
    }

    async saveAccount() {
        await this.saveButton.click();
        logger.info('Save button clicked');
    }

    async verifyMandatoryFieldError() {
        await expect(this.missingFieldErrorMsg).toBeVisible();
        await expect(this.missingFieldErrorMsg).toContainText('Missing required field: Name');
        logger.info('missing field required error message is visible!');

    }

    async verifyAccountOverview(accountName) {
        await expect(this.page.getByRole('tabpanel', { name: 'OVERVIEW' })).toBeVisible();
        logger.info('Account Overview Page is displayed');

        const overviewAccountName =  this.page
        .getByRole('tabpanel', { name: 'OVERVIEW' })
        .getByText(accountName, { exact: true });

        await expect(overviewAccountName).toBeVisible();

        logger.info(`Account Name '${accountName}' is displayed`);
        }
        
    async searchAccount(accountName) {
    const searchBox = this.page.getByRole('textbox', {
        name: 'Search'
    });

    await searchBox.fill(accountName);
    await searchBox.press('Enter');
    logger.info('Searck button is clicked');
    }

    async verifyAccountSearchResult(accountName) {
    const accountLink = this.page
        .locator('iframe')
        .contentFrame()
        .getByRole('link', {
            name: accountName,
            exact: true
        });

    await expect(accountLink.first()).toBeVisible();

    logger.info(`Searched Account "${accountName}" is listed`);
    }

    async verifyNoAccountSearchResult(accountName) {
    const accountLink = this.page
        .locator('iframe')
        .contentFrame()
        .getByRole('link', {
            name: accountName,
            exact: true
        });

    await expect(accountLink).toHaveCount(0);

    logger.info(`No matching account found for "${accountName}"`);
    }

    //Open Account
    async openAccountDetails(accountName) {

        const accountLink = this.page
            .frameLocator('iframe')
            .getByRole('link', {
                name: accountName,
                exact: true
            }).first();

        await expect(accountLink).toBeVisible();
        await accountLink.click();
    }
}

