// Generated from: features\login.feature
import { test } from "playwright-bdd";

test.describe('SuiteCRM login', () => {

  test.describe('SuiteCRM Login - <test_case_name>', () => {

    test('SuiteCRM Login - invalid_user', async ({ Given, When, Then, page }) => { 
      await Given('I am on the SuiteCRM login page', null, { page }); 
      await When('I log in for test case "invalid_user"', null, { page }); 
      await Then('I should see the expected outcome for "invalid_user"', null, { page }); 
    });

    test('SuiteCRM Login - valid_user', async ({ Given, When, Then, page }) => { 
      await Given('I am on the SuiteCRM login page', null, { page }); 
      await When('I log in for test case "valid_user"', null, { page }); 
      await Then('I should see the expected outcome for "valid_user"', null, { page }); 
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
  {"pwTestLine":8,"pickleLine":17,"tags":[],"steps":[{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given I am on the SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I log in for test case \"invalid_user\"","stepMatchArguments":[{"group":{"start":23,"value":"\"invalid_user\"","children":[{"start":24,"value":"invalid_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected outcome for \"invalid_user\"","stepMatchArguments":[{"group":{"start":38,"value":"\"invalid_user\"","children":[{"start":39,"value":"invalid_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":14,"pickleLine":20,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given I am on the SuiteCRM login page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I log in for test case \"valid_user\"","stepMatchArguments":[{"group":{"start":23,"value":"\"valid_user\"","children":[{"start":24,"value":"valid_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I should see the expected outcome for \"valid_user\"","stepMatchArguments":[{"group":{"start":38,"value":"\"valid_user\"","children":[{"start":39,"value":"valid_user","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end