import { Locator, Page } from '@playwright/test';

/**
 * Base Component class providing scoped locator resolution and common UI actions.
 */
export abstract class BaseComponent {
  constructor(
    protected readonly page: Page,
    protected readonly root: Locator
  ) {}

  /**
   * Returns the root locator of this component.
   */
  getRoot(): Locator {
    return this.root;
  }

  /**
   * Checks if this component is visible.
   */
  async isVisible(): Promise<boolean> {
    return this.root.isVisible();
  }
}
