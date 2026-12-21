// Generated from: features\login.feature
import { test } from "playwright-bdd";

test.describe('SuiteCRM login', () => {

  test('Log in with valid credentials', async ({ Given, When, Then, page }) => { 
    await Given('the user is on SuiteCRM login page', null, { page }); 
    await When('the user attempts login with valid username and password from env file and click login button', null, { page }); 
    await Then('the user should see the Home page', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user is on SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user attempts login with valid username and password from env file and click login button","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then the user should see the Home page","stepMatchArguments":[]}]},
]; // bdd-data-end