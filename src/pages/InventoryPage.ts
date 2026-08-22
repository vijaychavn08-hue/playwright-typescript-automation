import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { NavigationComponent } from '../components/NavigationComponent';
import { ProductCardComponent } from '../components/ProductCardComponent';

/**
 * Page Object for SauceDemo Inventory Catalog Page.
 */
export class InventoryPage extends BasePage {
  readonly header: HeaderComponent;
  readonly navigation: NavigationComponent;

  private readonly title: Locator = this.page.locator('.title');
  private readonly sortDropdown: Locator = this.page.locator('.product_sort_container');
  private readonly productItems: Locator = this.page.locator('.inventory_item');

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.navigation = new NavigationComponent(page);
  }

  async isAt(): Promise<boolean> {
    return (await this.title.isVisible()) && (await this.getSectionTitle()) === 'Products';
  }

  async expectInventoryPage(): Promise<void> {
    await expect(this.title).toBeVisible();
    await expect(this.title).toHaveText('Products');
    await expect(this.page).toHaveURL(/.*inventory\.html/);
  }

  async getProductCount(): Promise<number> {
    return this.productItems.count();
  }

  async getProductCards(): Promise<ProductCardComponent[]> {
    const count = await this.productItems.count();
    const cards: ProductCardComponent[] = [];
    for (let i = 0; i < count; i++) {
      cards.push(new ProductCardComponent(this.page, this.productItems.nth(i)));
    }
    return cards;
  }

  getProductCardByName(productName: string): ProductCardComponent {
    const cardRoot = this.productItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
    return new ProductCardComponent(this.page, cardRoot);
  }

  async addProductToCart(productName: string): Promise<void> {
    const card = this.getProductCardByName(productName);
    await card.addToCart();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const card = this.getProductCardByName(productName);
    await card.removeFromCart();
  }

  async openProductDetails(productName: string): Promise<void> {
    const card = this.getProductCardByName(productName);
    await card.clickTitle();
    await this.page.waitForURL(/.*inventory-item\.html/);
  }

  async selectSortOption(valueOrLabel: string): Promise<void> {
    // Allows selecting by value ("az", "za", "lohi", "hilo") or visible text
    if (['az', 'za', 'lohi', 'hilo'].includes(valueOrLabel.toLowerCase())) {
      await this.sortDropdown.selectOption(valueOrLabel.toLowerCase());
    } else {
      await this.sortDropdown.selectOption({ label: valueOrLabel });
    }
  }

  async getAllProductTitles(): Promise<string[]> {
    return this.productItems.locator('.inventory_item_name').allTextContents();
  }

  async getAllProductPrices(): Promise<number[]> {
    const priceTexts = await this.productItems.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((txt) => parseFloat(txt.replace('$', '').trim()) || 0);
  }

  async openCart(): Promise<void> {
    await this.header.clickCart();
    await this.page.waitForURL(/.*cart\.html/);
  }

  async logout(): Promise<void> {
    await this.header.clickMenu();
    await this.navigation.expectMenuOpen();
    await this.navigation.clickLogout();
    await this.page.waitForURL((url) => !url.href.includes('inventory'));
  }
}
