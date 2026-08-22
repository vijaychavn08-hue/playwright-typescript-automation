import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { CartItemComponent } from '../components/CartItemComponent';

/**
 * Page Object for SauceDemo Shopping Cart Page.
 */
export class CartPage extends BasePage {
  readonly header: HeaderComponent;

  private readonly title: Locator = this.page.locator('.title');
  private readonly cartItems: Locator = this.page.locator('.cart_item');
  private readonly continueShoppingButton: Locator = this.page.locator('#continue-shopping, [data-test="continue-shopping"]');
  private readonly checkoutButton: Locator = this.page.locator('#checkout, [data-test="checkout"]');

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  async isAt(): Promise<boolean> {
    return (await this.title.isVisible()) && (await this.getSectionTitle()) === 'Your Cart';
  }

  async expectCartPage(): Promise<void> {
    await expect(this.title).toBeVisible();
    await expect(this.title).toHaveText('Your Cart');
    await expect(this.page).toHaveURL(/.*cart\.html/);
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async getCartItems(): Promise<CartItemComponent[]> {
    const count = await this.cartItems.count();
    const items: CartItemComponent[] = [];
    for (let i = 0; i < count; i++) {
      items.push(new CartItemComponent(this.page, this.cartItems.nth(i)));
    }
    return items;
  }

  async hasItemNamed(productName: string): Promise<boolean> {
    const matching = this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
    return (await matching.count()) > 0;
  }

  async removeItem(productName: string): Promise<void> {
    const itemRoot = this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
    const removeBtn = itemRoot.locator('button:has-text("Remove"), button[id*="remove"]');
    await removeBtn.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
    await this.page.waitForURL(/.*inventory\.html/);
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
    await this.page.waitForURL(/.*checkout-step-one\.html/);
  }
}
