import { test, expect } from '@playwright/test';
const logger = require('../logger/logger.js');
export class Lead {
    constructor(page){
        this.page = page;
        this.leadsMenu = page.locator('a').filter({ hasText: /^Leads$/ });
        this.createLead = page.getByRole('link', { name: 'Create Lead', exact: true });
        this.createPageTitle = page.locator('scrm-dynamic-label');//);

      //  await page.locator('a').filter({ hasText: /^Leads$/ }).click();
 // await page.getByRole('link', { name: 'Create Lead', exact: true }).click();
 // await expect(page.locator('scrm-dynamic-label')).toContainText('Create');
    }

    async verifyCreateLeadPageNavigation() {
        logger.info('Verify Create Lead Navigation ');
        await expect(this.page).toHaveURL(process.env.CREATE_LEADS_URL);
        //await expect(this.createPageTitle).toContainText('Create');
        logger.info('Landed on create lead page!');
    }

     async verifyPageTitile() {
        logger.info('Verify Create Lead Navigation ');
        await expect(this.createPageTitle).toContainText('Create');
        logger.info('Landed on create lead page!');
    }

    async selectCreateLead(){
        logger.info('Slelecting Create Lead')
        await this.createLead.click();
    }
}