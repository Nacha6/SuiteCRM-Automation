Feature: Home page

	Scenario: Verify Headers
		Given user is on the SuiteCRM home page
		When user views the homepage dashboard
		Then user should see the navigation Menus displayed
