import { Login } from '../pom/Login.js';
import { Home } from '../pom/Homepage.js';
import { Lead } from '../pom/Leads.js';

import { createBdd } from "playwright-bdd";
import { readCSV } from '../utils/csvReader.js';
import { getCSVTestData } from '../utils/csvReader.js';

const { Given, When, Then } = createBdd();

When('user selects Create Lead from the Leads menu', async ({ page }) => {
  const leadsPage = new Lead(page);
  //const homepage = new Home(page);
  const login = new Login(page);
  await login.verifyHomepageHeader();
  await leadsPage.selectCreateLead();

});

Then('user should land on the create lead page', async ({ page }) => {
  const leadsPage = new Lead(page);
  await leadsPage.verifyCreateLeadPageNavigation();
  await leadsPage.verifyPageTitile();
});

When('user tries to create new lead with {string} from the test data file', async ({ page }, testCaseName) => {
  const selectedData = getCSVTestData('createLead.csv', testCaseName);
  console.log('-----------------------------------');
  console.log(`Test Case Name: ${selectedData.test_case_name}`);
  console.log(`first_name: ${selectedData.first_name}`);
  console.log(`last_name: ${selectedData.last_name}`);
  console.log('-----------------------------------');

  const leadsPage = new Lead(page);
  await leadsPage.createNewLead(selectedData.title, selectedData.first_name, selectedData.last_name, selectedData.department, selectedData.account_name, selectedData.primary_address);

});

Then('user should see error message as expected', async ({ page }) => {
 const leadsPage = new Lead(page);
 await leadsPage.verifyMissingFieldRqdMessage();
});

Then('user should see new lead created and user lands on the new lead as in {string} overview page', async ({page},testCaseName) => {
 const selectedData = getCSVTestData('createLead.csv', testCaseName);
  const leadsPage = new Lead(page);
 await leadsPage.verifyNewLeadName(selectedData.title,selectedData.first_name,selectedData.last_name);
  
});