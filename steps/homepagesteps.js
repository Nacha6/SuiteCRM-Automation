
import { test, expect } from '@playwright/test';
import { Home } from '../pom/Homepage.js';
import { Login } from '../pom/Login.js';
const logger = require('../logger/logger.js');
import { createBdd } from "playwright-bdd";
import { getCSVTestDataRows } from '../utils/csvReader.js';
const { Given, When, Then } = createBdd();
//let homepage ;

Given('user is on the SuiteCRM home page', async ({ page }) => {
  const login = new Login(page);
  await login.launchApp();
  await login.loginStandard(process.env.CRM_USERNAME,process.env.CRM_PASSWORD);
  //await login.loginStandard("will", "will"); // use valid credentials
  // use valid credentials
  await login.verifyHomepageHeader();

  const homepage = new Home(page);
});



When('user views the homepage dashboard from csv file for {string}', async ({ page }, testCaseName) => {

    logger.info(`Viewing SuiteCRM Homepage for: ${testCaseName}`);

});

Then('user should see the homepage elements displayed for {string}', async ({ page }, testCaseName) => {
  
  const selectedData = getCSVTestDataRows('homePage.csv', testCaseName);
  const homepage = new Home(page);


  logger.info('-----------------------------------');
  selectedData.forEach(data => {
        logger.info(`Test Case Name: ${data.test_case_name}`);
        logger.info(`Expected Message: ${data.expected_message}`);
    });

  logger.info('-----------------------------------');



   switch (testCaseName) {

        case 'Verify_Navigation_Menus':
            await homepage.verifyNavigationMenus();
            break;

        case 'Verify_SuiteCRM_Dashboard':
            await homepage.verifyDashboard();
            break;

        case 'Verify_Homepage_Actions':
            await expect(homepage.actions).toBeVisible();
            break;

        default:
            throw new Error(`Unknown test case: ${testCaseName}`);
    }
});


