Feature: Create Lead
    Background:
        Given user is on the SuiteCRM home page
        When user selects Create Lead from the Leads menu
        Then user should land on the create lead page

    Scenario Outline: Verify mandatory fileds
        When user tries to create new lead with "<test_case_name>" from the test data file
        Then user should see error message as expected
        Examples:
            | test_case_name  |
            | Missing_lastNme |
    
    Scenario Outline: Create new lead with valid data
     When user tries to create new lead with "<test_case_name>" from the test data file
        Then user should see new lead created and user lands on the new lead as in "<test_case_name>" overview page
        Examples:
            | test_case_name  |
            | Valid_Lead |