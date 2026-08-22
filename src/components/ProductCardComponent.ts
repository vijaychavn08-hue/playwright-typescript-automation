import { expect, Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

/**
 * Reusable Product Card Component on the Inventory Catalog.
 */
export class ProductCardComponent extends BaseComponent {
  private readonly title: Locator = this.root.locator('.inventory_item_name');
  private readonly description: Locator = this.root.locator('.inventory_item_desc');
  private readonly price: Locator = this.root.locator('.inventory_item_price');
  private readonly addToCartButton: Locator = this.root.locator('button[id*="add-to-cart"]');
  private readonly removeButton: Locator = this.root.locator('button[id*="remove"]');

  constructor(page: Page, root: Locator) {
    super(page, root);
  }

  async getTitle(): Promise<string> {
    return (await this.title.textContent())?.trim() || '';
  }

  async getDescription(): Promise<string> {
    return (await this.description.textContent())?.trim() || '';
  }

  async getPrice(): Promise<number> {
    const text = await this.price.textContent();
    return parseFloat(text?.replace('$', '').trim() || '0') || 0;
  }

  async clickTitle(): Promise<void> {
    await this.title.click();
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  async expectAddButtonVisible(): Promise<void> {
    await expect(this.addToCartButton).toBeVisible();
  }

  async expectRemoveButtonVisible(): Promise<void> {
    await expect(this.removeButton).toBeVisible();
  }
}
