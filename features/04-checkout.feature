@checkout
Feature: Checkout & Order Completion

  @smoke @regression
  Scenario: Complete checkout successfully
    Given I have added product "Sauce Labs Backpack" to my cart
    And I open the shopping cart
    When I proceed to checkout
    And I fill customer information with first name "Vijay", last name "Chavan", postal code "411001"
    And I click continue to order overview
    And I finish the order
    Then the order confirmation header should be "Thank you for your order!"

  @regression
  Scenario Outline: Checkout required field validations
    Given I have added product "Sauce Labs Onesie" to my cart
    And I open the shopping cart
    When I proceed to checkout
    And I fill customer information with first name "<firstName>", last name "<lastName>", postal code "<postalCode>"
    And I click continue expecting error
    Then I should see the checkout error message "<expectedError>"

    Examples:
      | firstName | lastName | postalCode | expectedError                 |
      |           | Chavan   | 411001     | Error: First Name is required |
      | Vijay     |          | 411001     | Error: Last Name is required  |
      | Vijay     | Chavan   |            | Error: Postal Code is required|
