@products
Feature: Product Catalog & Management

  @smoke @regression
  Scenario: View product catalog
    Given I am logged in as a valid user
    Then I should see the products page
    And I should see 6 products in the catalog

  @regression
  Scenario Outline: Sort products in catalog
    Given I am logged in as a valid user
    When I sort products by "<sortOption>"
    Then the products should be sorted according to "<sortOption>"

    Examples:
      | sortOption          |
      | Price (low to high) |
      | Price (high to low) |
      | Name (A to Z)       |
      | Name (Z to A)       |

  @smoke @regression
  Scenario: View product details and navigate back
    Given I am logged in as a valid user
    When I click on product "Sauce Labs Backpack"
    Then I should see product details for "Sauce Labs Backpack" with price 29.99
    When I click back to products
    Then I should see the products page
