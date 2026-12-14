
import { test, expect } from '@playwright/test';
import { Login } from '../pom/Login.js';
import dotenv from 'dotenv';
//import { readCSV } from '../utils/csvReader.js';

import { createBdd } from "playwright-bdd";

//dotenv.config();

const{Given,When, Then} = createBdd();
//let loginpage ;

Given('I am on the SuiteCRM login page', async ({page}) => {
    const loginpage = new Login(page);
    await loginpage.launchApp();

});



/*When('I enter the username {string} and password {string} and click login button', async ({page},username, password) => {
const loginpage = new Login(page);
await loginpage.loginStandard(username, password);
});*/

When('I enter the username and password and click login button', async ({page}) => {
const loginpage = new Login(page);
await loginpage.loginStandard();
});

Then('I should see the Home page', async ({page}) => {
   const loginpage = new Login(page);
   await loginpage.verifyHomepageHeader();
    
    
});
