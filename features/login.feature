Feature: SuiteCRM login

  #Scenario: Log in with valid credentials
  #Given I am on the SuiteCRM login page
  #When I enter the username "will" and password "will" and click login button
  #Then I should see the Home page

  Scenario Outline: SuiteCRM Login - <test_case_name>
    Given I am on the SuiteCRM login page
    When I log in for test case "<test_case_name>"
    Then I should see the expected outcome for "<test_case_name>"

    Examples:

     
      | test_case_name   |
      | invalid_user     |
      #| invalid_password |
      #| empty_fields |
      | valid_user       |