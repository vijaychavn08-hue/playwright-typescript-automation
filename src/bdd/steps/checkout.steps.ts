import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { TestDataLoader } from '../../utils/testDataLoader';

Given('I have added product {string} to my cart', async function (this: CustomWorld, productName: string) {
  const validUser = TestDataLoader.getValidUser();
  await this.loginPage.open();
  await this.loginPage.login(validUser.username, validUser.password);
  await this.inventoryPage.expectInventoryPage();
  await this.inventoryPage.addProductToCart(productName);
});

When('I proceed to checkout', async function (this: CustomWorld) {
  await this.cartPage.checkout();
  await this.checkoutPage.expectCheckoutStepOne();
});

When(
  'I fill customer information with first name {string}, last name {string}, postal code {string}',
  async function (this: CustomWorld, firstName: string, lastName: string, postalCode: string) {
    await this.checkoutPage.fillInformation(firstName, lastName, postalCode);
  }
);

When('I click continue to order overview', async function (this: CustomWorld) {
  await this.checkoutPage.clickContinue();
  await this.checkoutCompletePage.expectOverviewPage();
});

When('I click continue expecting error', async function (this: CustomWorld) {
  await this.checkoutPage.clickContinueExpectingError();
});

When('I finish the order', async function (this: CustomWorld) {
  await this.checkoutCompletePage.finishOrder();
});

Then('the order confirmation header should be {string}', async function (this: CustomWorld, expectedHeader: string) {
  await this.checkoutCompletePage.expectOrderCompletion(expectedHeader);
  expect(await this.checkoutCompletePage.getCompleteHeader()).toBe(expectedHeader);
});

Then('I should see the checkout error message {string}', async function (this: CustomWorld, expectedError: string) {
  await this.checkoutPage.expectErrorMessage(expectedError);
});
