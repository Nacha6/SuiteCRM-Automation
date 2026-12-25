
Feature: Search Account 

    Background:
        Given user is on the SuiteCRM home page

    Scenario: Search existing account
        When the user searches for an account using "Search_Account" from the test data file
        Then the matching account should be displayed in the search results

    Scenario: Search account with invalid name
    When the user searches for an account using "Search_Invalid_Account" from the test data file
    Then no matching account should be displayed in the search results
