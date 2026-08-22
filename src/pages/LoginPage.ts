import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for SauceDemo Login Page.
 */
export class LoginPage extends BasePage {
  private readonly usernameInput: Locator = this.page.locator('#user-name');
  private readonly passwordInput: Locator = this.page.locator('#password');
  private readonly loginButton: Locator = this.page.locator('#login-button');
  private readonly errorMessage: Locator = this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
    await this.usernameInput.waitFor({ state: 'visible', timeout: 15_000 });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.waitFor({ state: 'visible' });

    if (username) {
      await this.usernameInput.fill(username);
    } else {
      await this.usernameInput.clear();
    }

    if (password) {
      await this.passwordInput.fill(password);
    } else {
      await this.passwordInput.clear();
    }

    await this.loginButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent())?.trim() || '';
  }

  async expectErrorMessage(expected: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expected);
  }

  async expectErrorMessageContains(partial: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(partial);
  }

  async isAt(): Promise<boolean> {
    return this.loginButton.isVisible();
  }
}
