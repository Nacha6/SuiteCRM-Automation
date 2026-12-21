import { Login } from '../pom/Login.js';
import { Home } from '../pom/Homepage.js';
import { Lead } from '../pom/Leads.js';

import { createBdd } from "playwright-bdd";
const { Given, When, Then } = createBdd();

When('user selects Create Lead from the Leads menu', async ({page}) => {
    const leadsPage = new Lead(page);
    //const homepage = new Home(page);
     const login = new Login(page);
   await login.verifyHomepageHeader();
    await leadsPage.selectCreateLead();

});

Then('user should land on the create lead page', async ({page}) => {
  const leadsPage = new Lead(page);
 await leadsPage.verifyCreateLeadPageNavigation();
 await leadsPage.verifyPageTitile();
});