import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { TestDataLoader } from '../../utils/testDataLoader';

Given('I open the SauceDemo application', async function (this: CustomWorld) {
  await this.loginPage.open();
});

When('I login with valid credentials', async function (this: CustomWorld) {
  const validUser = TestDataLoader.getValidUser();
  await this.loginPage.login(validUser.username, validUser.password);
});

Then('I should see the products page', async function (this: CustomWorld) {
  await this.inventoryPage.expectInventoryPage();
});

Then('the application header title should be {string}', async function (this: CustomWorld, expectedTitle: string) {
  await this.inventoryPage.header.expectAppTitle(expectedTitle);
});

Given('I am logged in as a valid user', async function (this: CustomWorld) {
  const validUser = TestDataLoader.getValidUser();
  await this.loginPage.open();
  await this.loginPage.login(validUser.username, validUser.password);
  await this.inventoryPage.expectInventoryPage();
});

When('I open the sidebar navigation menu and click logout', async function (this: CustomWorld) {
  await this.inventoryPage.logout();
});

Then('I should be redirected to the login page', async function (this: CustomWorld) {
  expect(await this.loginPage.isAt()).toBe(true);
});
