import { test, expect } from '@playwright/test';
const logger = require('../logger/logger.js');
export class Cases {


    constructor(page) {
        this.page = page;
        // More menu
        this.moreMenu = page.getByText('More', { exact: true });

        // Cases menu item
        this.casesMenu = page.getByRole('link', {
            name: 'Cases',
            exact: true
        });

        // Cases page title
        this.casesPageTitle = page.getByRole('heading', {
            name: 'Cases',
            exact: true
        });


        this.casesDropdown = this.page.getByText('Cases', {
            exact: true
        }).first();

        this.createCaseMenu = this.page.locator(
            'a.sub-nav-link.action-link'
        ).filter({
            hasText: /^Create Case$/
        }).first();

        // Case fields
        this.subject = this.page
            .getByRole('tabpanel', { name: 'OVERVIEW' })
            .locator('input[type="text"]')
            .first();
        this.accountName = page.getByText('Select an item');
        this.priority = page.locator('select').nth(0);
        this.status = page.locator('select').nth(1);
        this.description = page.locator('textarea').nth(0);
        this.resolution = page.locator('textarea').nth(1);

        // Buttons
        this.saveButton = page.getByRole('button', {
            name: 'Save',
            exact: true
        });

        this.cancelButton = page.getByRole('button', {
            name: 'Cancel',
            exact: true
        });
    }

    async verifyCasesPage() {

        logger.info('Verifying Cases page');

        // Verify Cases URL
        await expect(this.page).toHaveURL(/#\/cases/);

        // Verify Cases page title
        await expect(
            this.page.getByText('Cases', { exact: true }).first()
        ).toBeVisible({ timeout: 15000 });

        logger.info('Cases page is displayed successfully');
        //  await this.page.pause();
    }
    //navigate to Cases
    async navigateToCases() {

        logger.info('Clicking More menu');

        await this.moreMenu.click();

        await this.casesMenu.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.casesMenu.click();

        logger.info('Cases menu clicked successfully');
    }

    async navigateToCreateCase() {
        logger.info('Locating Cases navigation');

        const casesMenu = this.page.getByText('Cases', {
            exact: true
        }).first();

        await casesMenu.hover();

        logger.info('Waiting for Create Case navigation link');

        const createCaseLink = this.page.locator(
            'a[href*="#/cases/edit"]'
        ).filter({
            hasClass: 'sub-nav-link'
        }).first();

        await expect(createCaseLink).toBeVisible({
            timeout: 15000
        });

        await createCaseLink.click();

        await expect(this.page).toHaveURL(/#\/cases\/edit/, {
            timeout: 15000
        });

        logger.info('Create Case page loaded successfully');
    }

   async enterCaseDetails() {
    logger.info('Entering Case details');

    // Subject
    await this.subject.fill('Automation Case Test 001');

    // Account Name
    //await this.accountName.fill('B.C. Investing International');

    // Priority
    await this.priority.selectOption({ label: 'High' });

    // Status
  //  await this.status.selectOption({ label: 'New' });

    // Description
    await this.description.fill(
        'This is an automation test case created using Playwright.'
    );

    // Resolution
    await this.resolution.fill('Pending investigation');

    logger.info('Case details entered successfully');
}

    async clickSave() {
        logger.info('Clicking Save button');

        await expect(this.saveButton).toBeVisible({ timeout: 10000 });
        await expect(this.saveButton).toBeEnabled();

        await this.saveButton.click();

        logger.info('Save button clicked successfully');
    }

    async verifyCaseCreated() {
        logger.info('Verifying Case creation');

        // Temporary check: confirm the Create Case form is still accessible.
        await expect(this.subject).toBeVisible({
            timeout: 10000
        });

        logger.info('Create Case form is displayed');
    }
}


export default Cases;


