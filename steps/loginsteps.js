import { Login } from '../pom/Login.js';
import path from 'path';
import dotenv from 'dotenv';
import { createBdd } from 'playwright-bdd';

import { readCSV } from '../utils/csvReader.js';

const logger = require('../logger/logger.js');
import { getCSVTestData } from '../utils/csvReader.js';


dotenv.config();

const { Given, When, Then } = createBdd();



Given('the user is on SuiteCRM login page', async ({ page }) => {
    const loginpage = new Login(page);
    await loginpage.launchApp();

});


When('the user attempts login with valid username and password from env file and click login button', async ({ page }) => {
    const loginpage = new Login(page);
    await loginpage.loginStandard(process.env.CRM_USERNAME, process.env.CRM_PASSWORD);
});

Then('the user should see the Home page', async ({ page }) => {
    const loginpage = new Login(page);
    await loginpage.verifyHomepageHeader();

});


When(
    'the user attempts login with invalid credentials from csv file for {string} and click login button',
    async ({ page }, testCaseName) => {

        // const selectedData = getLoginTestData(testCaseName);
        const selectedData = getCSVTestData('invalidLogin.csv', testCaseName);

        logger.info('-----------------------------------');
        logger.info(`Test Case Name: ${selectedData.test_case_name}`);
        logger.info(`Username: ${selectedData.username}`);
        logger.info(`Expected Message: ${selectedData.expected_message}`);
        logger.info('-----------------------------------');

        const loginpage = new Login(page);

        await loginpage.loginStandard(
            selectedData.username,
            selectedData.password
        );
    }
);

Then(
    'the user should see the expected error message for {string}',
    async ({ page }, testCaseName) => {


        // const selectedData = getLoginTestData(testCaseName);

        const selectedData = getCSVTestData('invalidLogin.csv', testCaseName);

        logger.info(
            `[${selectedData.test_case_name}] Verifying error message: ${selectedData.expected_message}`
        );

        const loginpage = new Login(page);

        // NEW: Handle empty credentials separately
        if (testCaseName === 'Empty_credentials') {

            await loginpage.verifyEmptyCredentialsErrors(
                selectedData.expected_message
            );

        } else {

            await loginpage.verifyErrorMessage(
                selectedData.expected_message
            );
        }

        // NEW: Log successful verification
        logger.info(
            `[${testCaseName}] Expected error message verified successfully`
        );
    }
);
