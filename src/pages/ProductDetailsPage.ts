import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from '../components/HeaderComponent';

/**
 * Page Object for SauceDemo Product Details Page.
 */
export class ProductDetailsPage extends BasePage {
  readonly header: HeaderComponent;

  private readonly backButton: Locator = this.page.locator('#back-to-products, [data-test="back-to-products"]');
  private readonly title: Locator = this.page.locator('.inventory_details_name');
  private readonly description: Locator = this.page.locator('.inventory_details_desc');
  private readonly price: Locator = this.page.locator('.inventory_details_price');
  private readonly addToCartButton: Locator = this.page.locator('button:has-text("Add to cart"), button[id*="add-to-cart"]');
  private readonly removeButton: Locator = this.page.locator('button:has-text("Remove"), button[id*="remove"]');

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  async isAt(): Promise<boolean> {
    return this.page.url().includes('inventory-item.html');
  }

  async getProductName(): Promise<string> {
    return (await this.title.textContent())?.trim() || '';
  }

  async getProductDescription(): Promise<string> {
    return (await this.description.textContent())?.trim() || '';
  }

  async getProductPrice(): Promise<number> {
    const text = await this.price.textContent();
    return parseFloat(text?.replace('$', '').trim() || '0') || 0;
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
    await this.page.waitForURL(/.*inventory\.html/);
  }

  async expectProductName(name: string): Promise<void> {
    await expect(this.title).toHaveText(name);
  }

  async expectProductPrice(price: number): Promise<void> {
    await expect(this.price).toContainText(price.toFixed(2));
  }
}
