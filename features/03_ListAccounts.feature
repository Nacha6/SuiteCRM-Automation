
Feature: List Accounts

Background:
Given user is on the SuiteCRM home page

Scenario: Verify Accounts Navigation
When user selects View Accounts from the Accounts menu
Then user should land on the Accounts list page
