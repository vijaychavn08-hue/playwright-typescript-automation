import { expect, Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

/**
 * Reusable Navigation Sidebar Menu Component.
 */
export class NavigationComponent extends BaseComponent {
  private readonly allItemsLink: Locator = this.root.locator('#inventory_sidebar_link');
  private readonly aboutLink: Locator = this.root.locator('#about_sidebar_link');
  private readonly logoutLink: Locator = this.root.locator('#logout_sidebar_link');
  private readonly resetLink: Locator = this.root.locator('#reset_sidebar_link');
  private readonly closeButton: Locator = this.page.locator('#react-burger-cross-btn');

  constructor(page: Page) {
    super(page, page.locator('.bm-menu-wrap'));
  }

  async clickAllItems(): Promise<void> {
    await this.allItemsLink.click();
  }

  async clickAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }

  async clickResetAppState(): Promise<void> {
    await this.resetLink.click();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }

  async expectMenuOpen(): Promise<void> {
    await expect(this.logoutLink).toBeVisible();
  }
}
