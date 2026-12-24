Feature: Home page

	Scenario Outline: Verify HomePage Elements
		Given user is on the SuiteCRM home page
		When user views the homepage dashboard from csv file for "<test_case_name>"
		Then user should see the homepage elements displayed for "<test_case_name>"
		 Examples:
            | test_case_name    |
            | Verify_Navigation_Menus     |
			| Verify_SuiteCRM_Dashboard   |
            | Verify_Homepage_Actions     |
            
