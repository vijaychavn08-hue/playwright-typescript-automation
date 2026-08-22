import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { NavigationComponent } from '../components/NavigationComponent';
import { TestDataLoader } from '../utils/testDataLoader';

/**
 * Custom Fixtures Type Definition
 */
export type FrameworkFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  checkoutCompletePage: CheckoutCompletePage;
  header: HeaderComponent;
  navigation: NavigationComponent;
  loggedInPage: InventoryPage;
};

/**
 * Extended Playwright Test with custom typed fixtures.
 */
export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  navigation: async ({ page }, use) => {
    await use(new NavigationComponent(page));
  },

  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const validUser = TestDataLoader.getValidUser();
    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.expectInventoryPage();
    await use(inventoryPage);
  },
});

export { expect };
