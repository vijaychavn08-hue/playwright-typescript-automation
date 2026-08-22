import { Page } from '@playwright/test';

/**
 * Abstract Base Page providing foundational navigation and page methods.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /**
   * Navigates to a specific path relative to baseURL.
   */
  async navigateTo(path = ''): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Returns current URL.
   */
  getUrl(): string {
    return this.page.url();
  }

  /**
   * Returns current page title.
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Gets heading / section title if available.
   */
  async getSectionTitle(): Promise<string> {
    const title = this.page.locator('.title');
    return (await title.textContent())?.trim() || '';
  }

  /**
   * Scrolls to bottom of page.
   */
  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }
}
