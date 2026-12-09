Feature: SuiteCRM login

	Scenario: Log in with valid credentials
		Given I am on the SuiteCRM login page
		When I enter the username "will" and password "will" and click login button
		Then I should see the Home page
