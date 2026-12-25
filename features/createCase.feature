Feature: CreateCase Module

    Background:
        Given user is on Cases page


    Scenario: Verify Create Case page
        When user clicks on Create Case and enter details and clicks Save button
        Then user should see the Case created successfully
