import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Then('I should see {int} products in the catalog', async function (this: CustomWorld, expectedCount: number) {
  expect(await this.inventoryPage.getProductCount()).toBe(expectedCount);
});

When('I sort products by {string}', async function (this: CustomWorld, sortOption: string) {
  await this.inventoryPage.selectSortOption(sortOption);
});

Then('the products should be sorted according to {string}', async function (this: CustomWorld, sortOption: string) {
  if (sortOption.toLowerCase().includes('low to high')) {
    const prices = await this.inventoryPage.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  } else if (sortOption.toLowerCase().includes('high to low')) {
    const prices = await this.inventoryPage.getAllProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  } else if (sortOption.toLowerCase().includes('a to z')) {
    const titles = await this.inventoryPage.getAllProductTitles();
    const sorted = [...titles].sort();
    expect(titles).toEqual(sorted);
  } else if (sortOption.toLowerCase().includes('z to a')) {
    const titles = await this.inventoryPage.getAllProductTitles();
    const sorted = [...titles].sort().reverse();
    expect(titles).toEqual(sorted);
  }
});

When('I click on product {string}', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.openProductDetails(productName);
});

Then(
  'I should see product details for {string} with price {float}',
  async function (this: CustomWorld, expectedName: string, expectedPrice: number) {
    expect(await this.productDetailsPage.isAt()).toBe(true);
    await this.productDetailsPage.expectProductName(expectedName);
    await this.productDetailsPage.expectProductPrice(expectedPrice);
  }
);

When('I click back to products', async function (this: CustomWorld) {
  await this.productDetailsPage.backToProducts();
});
