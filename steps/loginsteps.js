import { Login } from '../pom/Login.js';
import path from 'path';
import dotenv from 'dotenv';
import { createBdd } from 'playwright-bdd';
import { readCSV } from '../utils/csvReader.js';
import { getLoginTestData } from '../utils/csvReader.js';

dotenv.config();

const { Given, When, Then } = createBdd();

// const csvPath = path.resolve(process.cwd(), 'test-data/invalidLogin.csv');

// // Get a particular test case from invalidLogin CSV
// function getLoginTestData(testCaseName) {

//     const loginData = readCSV(csvPath);

//     const selectedData = loginData.find(
//         data => data.test_case_name === testCaseName
//     );

//     if (!selectedData) {
//         throw new Error(`Test case "${testCaseName}" not found in CSV file`);
//     }

//     return selectedData;
// }


Given('the user is on SuiteCRM login page', async ({page}) => {
    const loginpage = new Login(page);
    await loginpage.launchApp();

});

When('the user attemps login with valid username and password from env file and click login button', async ({page}) => {
const loginpage = new Login(page);
await loginpage.loginStandard(process.env.SUITECRM_USERNAME, process.env.SUITECRM_PASSWORD);
});

Then('the user should see the Home page', async ({page}) => {
   const loginpage = new Login(page);
   await loginpage.verifyHomepageHeader();    
    
});


// When('the user attempts login with invalid username and password from csv file and click login button', async ({page}) => {

//     const csvPath = path.join(__dirname, '../test-data/invalidLogin.csv');

//     const loginData = readCSV(csvPath);
//     const loginpage = new Login(page);

//     for (const data of loginData) {
       
//         await loginpage.launchApp();

//         await loginpage.loginStandard(data.username, data.password);

//         await loginpage.errorMessage.waitFor({ state: 'visible' });
//     }
// });

// Then('the user should see the error message', async ({page}) => {
//    const loginpage = new Login(page);
//     await expect(loginpage.errorMessage).toBeVisible();
// });

When(
    'the user attempts login with invalid credentials from csv file for {string} and click login button',
    async ({ page }, testCaseName) => {

        const selectedData = getLoginTestData(testCaseName);

        console.log('-----------------------------------');
        console.log(`Test Case Name: ${selectedData.test_case_name}`);
        console.log(`Username: ${selectedData.username}`);
        console.log(`Expected Message: ${selectedData.expected_message}`);
        console.log('-----------------------------------');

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

        const selectedData = getLoginTestData(testCaseName);

        console.log(
            `[${selectedData.test_case_name}] Verifying error message: ${selectedData.expected_message}`
        );

        const loginpage = new Login(page);

        // NEW: Handle empty credentials separately
        if (testCaseName === 'Empty_credentials') {

            await loginpage.verifyEmptyCredentialsErrors(
                selectedData.expected_message
            );

        } else {

            // EXISTING: Verify invalid username/password error
            await loginpage.verifyErrorMessage(
                selectedData.expected_message
            );
        }

        // NEW: Log successful verification
        console.log(
            `[${testCaseName}] Expected error message verified successfully`
        );
    }
);
