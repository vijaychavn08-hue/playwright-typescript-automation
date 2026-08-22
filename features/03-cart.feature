@cart
Feature: Shopping Cart Operations

  @smoke @regression
  Scenario: Add a product to cart and verify badge
    Given I am logged in as a valid user
    When I add product "Sauce Labs Backpack" to the cart
    Then the shopping cart badge count should be 1

  @regression
  Scenario: Remove product from inventory page
    Given I am logged in as a valid user
    When I add product "Sauce Labs Backpack" to the cart
    And I remove product "Sauce Labs Backpack" from the inventory
    Then the shopping cart badge should not be displayed

  @smoke @regression
  Scenario: View items on the cart page
    Given I am logged in as a valid user
    When I add product "Sauce Labs Backpack" to the cart
    And I add product "Sauce Labs Bike Light" to the cart
    And I open the shopping cart
    Then the cart page should display 2 items
    And the cart page should contain item "Sauce Labs Backpack"
    And the cart page should contain item "Sauce Labs Bike Light"

  @smoke @regression
  Scenario: Remove item from the cart page
    Given I am logged in as a valid user
    When I add product "Sauce Labs Onesie" to the cart
    And I open the shopping cart
    And I remove item "Sauce Labs Onesie" from the cart page
    Then the cart page should display 0 items
