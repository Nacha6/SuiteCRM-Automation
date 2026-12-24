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
    await this.page.pause();
}
}