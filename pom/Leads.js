import { test, expect } from '@playwright/test';
const logger = require('../logger/logger.js');
export class Lead {
    constructor(page) {
        this.page = page;
        this.leadsMenu = page.locator('a').filter({ hasText: /^Leads$/ });
        this.leadsHome = page.locator('scrm-list-header');//).toContainText('LEADS');
        this.createLead = page.getByRole('link', { name: 'Create Lead', exact: true });
        this.createPageTitle = page.locator('scrm-dynamic-label');
        this.firstName = page.getByRole('textbox').nth(1);//.click();
        this.lastName = page.getByRole('textbox').nth(2);//.click();
        this.btnOverview = page.getByText('OVERVIEW');
        this.nameTitle = page.locator('select');

        this.jobTitle = page.getByRole('textbox').nth(3);//.click();
        this.department = page.getByRole('textbox').nth(5);//.click();
        this.accountName = page.locator('.dynamic-field.dynamic-field-mode-edit.' +
            'dynamic-field-name-account_name > div > .d-flex > .flex-grow-1 > .form-control');//.click();
        this.address = page.locator('scrm-group-field').filter({ hasText: 'Primary Address Street' }).locator('textarea');//.click();
        this.btnSave = page.getByRole('button', { name: 'Save' });//.click();
        this.missingFieldErrorMsg = page.getByText('Missing required field: Last');//.toBeVisible();
        /////////////// Lead Overview//////////////

        //this.leadName = this.page.locator('scrm-dynamic-label').textContent();
        this.leadName = this.page.locator('scrm-base-record-header scrm-dynamic-label').first();

        //getByText('Mr. John Doe');

    }

    async clickLeadsMenu() {
        logger.info('Selecting Leads menu ');
        await (this.leadsMenu).click();

        // Wait for SuiteCRM's Angular router to update the URL to Leads
        await this.page.waitForURL('https://suite8demo.suiteondemand.com/#/leads');
        logger.info('Landed on Leads page!');
        logger.info(' lead url = ' + this.page.url());
        await expect(this.leadsHome).toContainText('LEADS');
    }

    async verifyCreateLeadPageNavigation() {
        logger.info('Verify Create Lead Navigation ');
        logger.info(' create lead url = ' + this.page.url());
        // Wait for SuiteCRM's Angular router to update the URL to create Leads
        // await this.page.waitForURL(process.env.CREATE_LEADS_URL, { waitUntil: 'commit' });
        await expect(this.page).toHaveURL(process.env.CREATE_LEADS_URL);

        logger.info('create lead url after waiting..' + this.page.url());
        await expect(this.createPageTitle).toContainText('Create');
        logger.info('verifyCreateLeadPageNavigation() success!  Landed on create lead page!');
    }

    async verifyPageTitile() {
        logger.info('Verify Create Lead page title ');
        await expect(this.createPageTitle).toContainText('Create');
        logger.info('Landed on create lead page!');
    }

    async verifyNewLeadName(nameTitle, firstName, lastName) {
        logger.info('Verify new lead full name');

        const leadFullName = [nameTitle, firstName, lastName]
            .map(part => part?.trim())
            .filter(Boolean)
            .join(' ');

        await expect(this.leadName).toHaveText(leadFullName);

        const actualName = (await this.leadName.textContent()).trim();
        logger.info(`Verified new lead full name: ${actualName}`);
    }

    async verifyMissingFieldRqdMessage() {
        logger.info('Verify missing field required error message');
        await expect(this.missingFieldErrorMsg).toBeVisible();
        await expect(this.missingFieldErrorMsg).toContainText('Missing required field: Last Name');
        logger.info('missing field required error message is visible!');
        logger.info('error message: ' + await this.missingFieldErrorMsg.textContent())
    }

    async verifyPageTitile() {
        logger.info('Verify Create Lead page title ');
        await expect(this.createPageTitle).toContainText('Create');
        logger.info('Landed on create lead page!');
    }
    async selectCreateLead() {
        logger.info('Slelecting Create Lead')
        // Hover over the Leads menu item to trigger the dropdown
        await this.leadsMenu.hover();
        await this.createLead.click();
    }

    async createNewLead(title, firstName, lastName, department, accountName, primaryAddress) {
        logger.info('Entering create lead values');

        if (title && title.trim()) {
            await this.nameTitle.selectOption(title.trim());
        }
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.department.fill(department);
        await this.accountName.fill(accountName);
        await this.accountName.fill(primaryAddress);
        await this.btnSave.click();

    }

}