import { Page, Locator } from '@playwright/test';

/**
 * Utility class providing explicit polling and synchronization helpers.
 */
export class WaitUtils {
  /**
   * Polls until a predicate function evaluates to true or times out.
   */
  static async waitUntil(
    predicate: () => Promise<boolean>,
    timeoutMs = 10_000,
    intervalMs = 250
  ): Promise<boolean> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeoutMs) {
      if (await predicate()) {
        return true;
      }
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
    return false;
  }

  /**
   * Waits for page network idle state.
   */
  static async waitForNetworkIdle(page: Page, timeoutMs = 5_000): Promise<void> {
    try {
      await page.waitForLoadState('networkidle', { timeout: timeoutMs });
    } catch {
      // Gracefully continue if networkidle takes longer on dynamic SPAs
    }
  }

  /**
   * Waits for a locator to be visible and stable.
   */
  static async waitForVisible(locator: Locator, timeoutMs = 5_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  /**
   * Waits for a locator to be hidden / detached.
   */
  static async waitForHidden(locator: Locator, timeoutMs = 5_000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout: timeoutMs });
  }
}
