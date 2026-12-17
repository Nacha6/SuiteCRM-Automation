// Generated from: features\login.feature
import { test } from "playwright-bdd";

test.describe('SuiteCRM login', () => {

  test('Log in with valid credentials', async ({ Given, When, Then, page }) => { 
    await Given('the user is on SuiteCRM login page', null, { page }); 
    await When('the user attempts login with valid username and password from env file and click login button', null, { page }); 
    await Then('the user should see the Home page', null, { page }); 
  });

  test.describe('Log in with invalid credentials', () => {

    test('Example #1', async ({ Given, When, Then, page }) => { 
      await Given('the user is on SuiteCRM login page', null, { page }); 
      await When('the user attempts login with invalid credentials from csv file for "Invalid_user" and click login button', null, { page }); 
      await Then('the user should see the expected error message for "Invalid_user"', null, { page }); 
    });

    test('Example #2', async ({ Given, When, Then, page }) => { 
      await Given('the user is on SuiteCRM login page', null, { page }); 
      await When('the user attempts login with invalid credentials from csv file for "Invalid_password" and click login button', null, { page }); 
      await Then('the user should see the expected error message for "Invalid_password"', null, { page }); 
    });

    test('Example #3', async ({ Given, When, Then, page }) => { 
      await Given('the user is on SuiteCRM login page', null, { page }); 
      await When('the user attempts login with invalid credentials from csv file for "Empty_credentials" and click login button', null, { page }); 
      await Then('the user should see the expected error message for "Empty_credentials"', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given the user is on SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When the user attempts login with valid username and password from env file and click login button","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the user should see the Home page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user is on SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When the user attempts login with invalid credentials from csv file for \"Invalid_user\" and click login button","stepMatchArguments":[{"group":{"start":67,"value":"\"Invalid_user\"","children":[{"start":68,"value":"Invalid_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the user should see the expected error message for \"Invalid_user\"","stepMatchArguments":[{"group":{"start":51,"value":"\"Invalid_user\"","children":[{"start":52,"value":"Invalid_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":17,"tags":[],"steps":[{"pwStepLine":21,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user is on SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When the user attempts login with invalid credentials from csv file for \"Invalid_password\" and click login button","stepMatchArguments":[{"group":{"start":67,"value":"\"Invalid_password\"","children":[{"start":68,"value":"Invalid_password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the user should see the expected error message for \"Invalid_password\"","stepMatchArguments":[{"group":{"start":51,"value":"\"Invalid_password\"","children":[{"start":52,"value":"Invalid_password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":18,"tags":[],"steps":[{"pwStepLine":27,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user is on SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When the user attempts login with invalid credentials from csv file for \"Empty_credentials\" and click login button","stepMatchArguments":[{"group":{"start":67,"value":"\"Empty_credentials\"","children":[{"start":68,"value":"Empty_credentials","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the user should see the expected error message for \"Empty_credentials\"","stepMatchArguments":[{"group":{"start":51,"value":"\"Empty_credentials\"","children":[{"start":52,"value":"Empty_credentials","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end