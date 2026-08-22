import { expect, Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

/**
 * Reusable Header Component for SauceDemo.
 */
export class HeaderComponent extends BaseComponent {
  private readonly appLogo: Locator = this.root.locator('.app_logo');
  private readonly cartLink: Locator = this.root.locator('.shopping_cart_link');
  private readonly cartBadge: Locator = this.root.locator('.shopping_cart_badge');
  private readonly menuButton: Locator = this.root.locator('#react-burger-menu-btn');

  constructor(page: Page) {
    super(page, page.locator('.primary_header'));
  }

  async getAppTitle(): Promise<string> {
    return (await this.appLogo.textContent())?.trim() || '';
  }

  async expectAppTitle(expectedTitle = 'Swag Labs'): Promise<void> {
    await expect(this.appLogo).toHaveText(expectedTitle);
  }

  async getCartCount(): Promise<number> {
    if (await this.cartBadge.isVisible()) {
      const text = await this.cartBadge.textContent();
      return parseInt(text?.trim() || '0', 10);
    }
    return 0;
  }

  async expectCartCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).not.toBeVisible();
    } else {
      await expect(this.cartBadge).toBeVisible();
      await expect(this.cartBadge).toHaveText(String(count));
    }
  }

  async clickCart(): Promise<void> {
    await this.cartLink.click();
  }

  async clickMenu(): Promise<void> {
    await this.menuButton.click();
  }
}
