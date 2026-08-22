import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I add product {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.addProductToCart(productName);
});

Then('the shopping cart badge count should be {int}', async function (this: CustomWorld, expectedCount: number) {
  await this.inventoryPage.header.expectCartCount(expectedCount);
});

When('I remove product {string} from the inventory', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.removeProductFromCart(productName);
});

Then('the shopping cart badge should not be displayed', async function (this: CustomWorld) {
  await this.inventoryPage.header.expectCartCount(0);
});

When('I open the shopping cart', async function (this: CustomWorld) {
  await this.inventoryPage.openCart();
  await this.cartPage.expectCartPage();
});

Then('the cart page should display {int} items', async function (this: CustomWorld, expectedCount: number) {
  expect(await this.cartPage.getItemCount()).toBe(expectedCount);
});

Then('the cart page should contain item {string}', async function (this: CustomWorld, productName: string) {
  expect(await this.cartPage.hasItemNamed(productName)).toBe(true);
});

When('I remove item {string} from the cart page', async function (this: CustomWorld, productName: string) {
  await this.cartPage.removeItem(productName);
});
