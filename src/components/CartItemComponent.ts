import { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

/**
 * Reusable Cart Item Component on the Cart page.
 */
export class CartItemComponent extends BaseComponent {
  private readonly quantity: Locator = this.root.locator('.cart_quantity');
  private readonly title: Locator = this.root.locator('.inventory_item_name');
  private readonly description: Locator = this.root.locator('.inventory_item_desc');
  private readonly price: Locator = this.root.locator('.inventory_item_price');
  private readonly removeButton: Locator = this.root.locator('button:has-text("Remove"), button[id*="remove"]');

  constructor(page: Page, root: Locator) {
    super(page, root);
  }

  async getTitle(): Promise<string> {
    return (await this.title.textContent())?.trim() || '';
  }

  async getDescription(): Promise<string> {
    return (await this.description.textContent())?.trim() || '';
  }

  async getQuantity(): Promise<number> {
    const text = await this.quantity.textContent();
    return parseInt(text?.trim() || '1', 10);
  }

  async getPrice(): Promise<number> {
    const text = await this.price.textContent();
    return parseFloat(text?.replace('$', '').trim() || '0') || 0;
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
