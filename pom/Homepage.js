import { test, expect } from '@playwright/test';
const logger = require('../logger/logger.js');
export class Home {


    constructor(page) {
        this.page = page;
        // Navigation menus
        this.accounts = page.locator('a').filter({ hasText: /^Accounts$/ });
        this.opportunities = page.locator('a').filter({ hasText: /^Opportunities$/ });


        //SuiteCRM Dashboard

        this.suitecrmdb = page.locator('iframe').contentFrame().getByRole('link', { name: 'SUITECRM DASHBOARD' });
        this.actions = page.locator('iframe').contentFrame().getByRole('link', { name: 'ACTIONS' });


    }

    async verifyDashboard() {
        logger.info('Verify Dashboard');
        await expect(this.suitecrmdb).toBeVisible();
        await expect(this.actions).toBeVisible();
        logger.info('Dashboard is visible');


    }
    async verifyNavigationMenus() {
        logger.info('Verify Navigation Menus');
        await expect(this.accounts).toBeVisible();
        await expect(this.opportunities).toBeVisible();
        logger.info('Navigation Menus are visible');
    }
   

async clickCases() {
    logger.info('Clicking More menu');

    await this.page.getByText('More', { exact: true }).click();

    logger.info('Clicking Cases menu');

    const casesMenu = this.page.getByRole('link', {
        name: 'Cases',
        exact: true
    });

    await expect(casesMenu).toBeVisible();
    await casesMenu.click();

    // Wait until Cases page loads
    await this.page.waitForURL('**/#/cases**');

    // Wait for Cases page title
    await expect(
        this.page.getByText('CASES', { exact: true })
    ).toBeVisible({ timeout: 30000 });

    logger.info('Cases page loaded successfully');
}
}
   






