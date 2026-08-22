import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';

/**
 * Custom Cucumber World managing Playwright lifecycle and Page Object instances.
 */
export class CustomWorld extends World {
  browser: Browser | null = null;
  context: BrowserContext | null = null;
  page: Page | null = null;

  loginPage!: LoginPage;
  inventoryPage!: InventoryPage;
  productDetailsPage!: ProductDetailsPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;
  checkoutCompletePage!: CheckoutCompletePage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  /**
   * Initializes all Page Objects bound to the current scenario page instance.
   */
  initPages(page: Page): void {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.inventoryPage = new InventoryPage(page);
    this.productDetailsPage = new ProductDetailsPage(page);
    this.cartPage = new CartPage(page);
    this.checkoutPage = new CheckoutPage(page);
    this.checkoutCompletePage = new CheckoutCompletePage(page);
  }
}

setWorldConstructor(CustomWorld);
