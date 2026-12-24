
Feature: Create Account

    Background:
        Given user is on the SuiteCRM home page
        When user selects Create Account from the Accounts menu
        Then user should land on the create account page

    Scenario Outline: Verify mandatory fields
        When user tries to create new account with "<test_case_name>" from the test data file
        Then user should see error message as expected 

        Examples:
            | test_case_name       |
            | Empty_Account_Name   |

    Scenario Outline: Create new account with valid data
        When user tries to create new account with "<test_case_name>" from the test data file
        Then user should see new account created and user lands on the account overview page

        Examples:
            | test_case_name          |
            | Create_Account_Mandatory|
            | Create_Account_All_Fields|
