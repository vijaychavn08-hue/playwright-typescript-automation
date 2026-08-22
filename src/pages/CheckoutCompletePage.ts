import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for Checkout Step Two (Overview) and Final Confirmation.
 */
export class CheckoutCompletePage extends BasePage {
  private readonly title: Locator = this.page.locator('.title');
  private readonly finishButton: Locator = this.page.locator('#finish, [data-test="finish"]');
  private readonly cancelButton: Locator = this.page.locator('#cancel, [data-test="cancel"]');
  private readonly completeHeader: Locator = this.page.locator('.complete-header, [data-test="complete-header"]');
  private readonly completeText: Locator = this.page.locator('.complete-text, [data-test="complete-text"]');
  private readonly backHomeButton: Locator = this.page.locator('#back-to-products, [data-test="back-to-products"]');
  private readonly subtotalLabel: Locator = this.page.locator('.summary_subtotal_label');
  private readonly taxLabel: Locator = this.page.locator('.summary_tax_label');
  private readonly totalLabel: Locator = this.page.locator('.summary_total_label');

  constructor(page: Page) {
    super(page);
  }

  async isAtOverview(): Promise<boolean> {
    return this.page.url().includes('checkout-step-two.html');
  }

  async isAtComplete(): Promise<boolean> {
    return this.page.url().includes('checkout-complete.html');
  }

  async expectOverviewPage(): Promise<void> {
    await expect(this.title).toBeVisible();
    await expect(this.title).toHaveText('Checkout: Overview');
    await expect(this.page).toHaveURL(/.*checkout-step-two\.html/);
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
    await this.page.waitForURL(/.*checkout-complete\.html/);
  }

  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
    await this.page.waitForURL(/.*inventory\.html/);
  }

  async getSubtotal(): Promise<number> {
    const text = await this.subtotalLabel.textContent();
    const match = text?.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getTax(): Promise<number> {
    const text = await this.taxLabel.textContent();
    const match = text?.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getTotal(): Promise<number> {
    const text = await this.totalLabel.textContent();
    const match = text?.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  async getCompleteHeader(): Promise<string> {
    return (await this.completeHeader.textContent())?.trim() || '';
  }

  async getCompleteText(): Promise<string> {
    return (await this.completeText.textContent())?.trim() || '';
  }

  async expectOrderCompletion(header = 'Thank you for your order!'): Promise<void> {
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeHeader).toHaveText(header);
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
    await this.page.waitForURL(/.*inventory\.html/);
  }
}
