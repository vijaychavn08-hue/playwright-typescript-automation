@login @negative
Feature: Negative Authentication Validation

  @regression
  Scenario: Locked out user receives error message
    Given I open the SauceDemo application
    When I attempt to login with username "locked_out_user" and password "secret_sauce"
    Then I should see the login error message "Epic sadface: Sorry, this user has been locked out."

  @regression
  Scenario Outline: Failed login with invalid or missing credentials
    Given I open the SauceDemo application
    When I attempt to login with username "<username>" and password "<password>"
    Then I should see the login error message "<expectedError>"

    Examples:
      | username      | password       | expectedError                                                               |
      | invalid_user  | wrong_password | Epic sadface: Username and password do not match any user in this service |
      |               | secret_sauce   | Epic sadface: Username is required                                          |
      | standard_user |                | Epic sadface: Password is required                                          |
      |               |                | Epic sadface: Username is required                                          |
