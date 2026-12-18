//import { Home } from '../pom/Homepage.js';
import { Lead } from '../pom/Leads.js';

import { createBdd } from "playwright-bdd";
const { Given, When, Then } = createBdd();

When('user selects Create Lead from the Leads menu', async ({page}) => {
    const leadsPage = new Lead(page);
    await leadsPage.selectCreateLead();

});

Then('user should land on the create lead page', async ({page}) => {
  const leadsPage = new Lead(page);
  leadsPage.verifyCreateLeadPageNavigation();
  leadsPage.verifyPageTitile();
});