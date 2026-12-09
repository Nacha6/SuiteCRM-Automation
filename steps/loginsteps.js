
import { test, expect } from '@playwright/test';
import { Login } from '../pom/Login.js';

import { createBdd } from "playwright-bdd";
const{Given,When, Then} = createBdd();
let loginpage ;

Given('I am on the SuiteCRM login page', async ({page}) => {
    loginpage = new Login(page);
    await loginpage.launchApp();

});



When('I enter the username {string} and password {string} and click login button', async ({page},username, password) => {

await loginpage.loginStandard(username, password);
});

Then('I should see the Home page', async ({page}) => {
   await loginpage.verifyHomepageHeader();
    
    
});
