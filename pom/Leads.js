import { test, expect } from '@playwright/test';
const logger = require('../logger/logger.js');
export class Lead {
    constructor(page) {
        this.page = page;
        this.leadsMenu = page.locator('a').filter({ hasText: /^Leads$/ });
        this.leadsHome = page.locator('scrm-list-header');//).toContainText('LEADS');
        this.createLead = page.getByRole('link', { name: 'Create Lead', exact: true });
        this.createPageTitle = page.locator('scrm-dynamic-label');

        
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
        await this.page.waitForURL(process.env.CREATE_LEADS_URL, { waitUntil: 'commit' });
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

    async selectCreateLead() {
        logger.info('Slelecting Create Lead')
        // Hover over the Leads menu item to trigger the dropdown
        await this.leadsMenu.hover();
        // Explicitly wait for 'Create Lead' in the dropdown to appear, then click it
        await this.createLead.waitFor({ state: 'visible', timeout: 5000 });
        await this.createLead.click();

        await this.verifyCreateLeadPageNavigation();
        await this.verifyPageTitile();


    }
}