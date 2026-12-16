// Generated from: features\homepage.feature
import { test } from "playwright-bdd";

test.describe('Home page', () => {

  test('Verify Headers', async ({ Given, When, Then, page }) => { 
    await Given('user is on the SuiteCRM home page', null, { page }); 
    await When('user views the homepage dashboard', null, { page }); 
    await Then('user should see the navigation Menus displayed', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\homepage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user is on the SuiteCRM home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user views the homepage dashboard","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then user should see the navigation Menus displayed","stepMatchArguments":[]}]},
]; // bdd-data-end