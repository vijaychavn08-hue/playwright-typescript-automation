@login
Feature: User Login & Authentication

  @smoke @regression
  Scenario: Successful login with valid credentials
    Given I open the SauceDemo application
    When I login with valid credentials
    Then I should see the products page
    And the application header title should be "Swag Labs"

  @smoke @regression
  Scenario: Successful logout from inventory sidebar
    Given I am logged in as a valid user
    When I open the sidebar navigation menu and click logout
    Then I should be redirected to the login page
