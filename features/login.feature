<<<<<<< Updated upstream
=======
Feature: SuiteCRM login

	Scenario: Log in with valid credentials
		Given the user is on SuiteCRM login page
		When the user attemps login with valid username and password from env file and click login button
		Then the user should see the Home page


    Scenario Outline: Log in with invalid credentials
        Given the user is on SuiteCRM login page
        When the user attempts login with invalid credentials from csv file for "<test_case_name>" and click login button
        Then the user should see the expected error message for "<test_case_name>"
        Examples:
            | test_case_name    |
            | Invalid_user      |
            | Invalid_password  |
            | Empty_credentials |
>>>>>>> Stashed changes
