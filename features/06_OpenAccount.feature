Feature: Open Account

    Background:
        Given user is on the SuiteCRM home page

    Scenario: Open existing account
        When user opens the account using "Open_Account" from the test data file
        Then account overview page should be displayed with correct account details for "Open_Account"