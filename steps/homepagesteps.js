
import { Home } from '../pom/Homepage.js';
import { Login } from '../pom/Login.js';

import { createBdd } from "playwright-bdd";
const { Given, When, Then } = createBdd();
//let homepage ;

Given('user is on the SuiteCRM home page', async ({ page }) => {
  const login = new Login(page);
  await login.launchApp();
  //await login.loginStandard(process.env.USERNAME,process.env.PASSWORD);
  await login.loginStandard("will", "will"); // use valid credentials
  // use valid credentials
  await login.verifyHomepageHeader();

  const homepage = new Home(page);
});



When('user views the homepage dashboard', async ({ page }) => {
  const homepage = new Home(page);
  await homepage.verifyDashboard();


});

Then('user should see the navigation Menus displayed', async ({ page }) => {
  const homepage = new Home(page);
  await homepage.verifyNavigationMenus();

});


