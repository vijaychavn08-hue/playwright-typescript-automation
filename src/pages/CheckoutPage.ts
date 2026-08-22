import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for Checkout Step One (Customer Information).
 */
export class CheckoutPage extends BasePage {
  private readonly title: Locator = this.page.locator('.title');
  private readonly firstNameInput: Locator = this.page.locator('#first-name, [data-test="firstName"]');
  private readonly lastNameInput: Locator = this.page.locator('#last-name, [data-test="lastName"]');
  private readonly postalCodeInput: Locator = this.page.locator('#postal-code, [data-test="postalCode"]');
  private readonly continueButton: Locator = this.page.locator('#continue, [data-test="continue"]');
  private readonly cancelButton: Locator = this.page.locator('#cancel, [data-test="cancel"]');
  private readonly errorMessage: Locator = this.page.locator('[data-test="error"], .error-message-container h3');

  constructor(page: Page) {
    super(page);
  }

  async isAt(): Promise<boolean> {
    return this.page.url().includes('checkout-step-one.html');
  }

  async expectCheckoutStepOne(): Promise<void> {
    await expect(this.title).toBeVisible();
    await expect(this.title).toHaveText('Checkout: Your Information');
    await expect(this.page).toHaveURL(/.*checkout-step-one\.html/);
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    if (firstName) {
      await this.firstNameInput.fill(firstName);
    } else {
      await this.firstNameInput.clear();
    }

    if (lastName) {
      await this.lastNameInput.fill(lastName);
    } else {
      await this.lastNameInput.clear();
    }

    if (postalCode) {
      await this.postalCodeInput.fill(postalCode);
    } else {
      await this.postalCodeInput.clear();
    }
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
    await this.page.waitForURL(/.*checkout-step-two\.html/);
  }

  async clickContinueExpectingError(): Promise<void> {
    await this.continueButton.click();
    await expect(this.errorMessage).toBeVisible();
  }

  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
    await this.page.waitForURL(/.*cart\.html/);
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent())?.trim() || '';
  }

  async expectErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expectedText);
  }
}
