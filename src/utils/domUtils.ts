import { Page, Locator } from '@playwright/test';

export interface ElementMetrics {
  tagName: string;
  visible: boolean;
  width: number;
  height: number;
  top: number;
  left: number;
  classes: string[];
  id: string | null;
}

export interface DiscoveredProduct {
  index: number;
  name: string;
  description: string;
  price: number;
  buttonText: string;
}

/**
 * DOM Utility interacting with in-browser JavaScript evaluation.
 */
export class DomUtils {
  /**
   * Evaluates dynamic element metrics in the browser context.
   */
  static async getElementMetrics(page: Page, selector: string): Promise<ElementMetrics | null> {
    return page.evaluate((sel: string) => {
      const element = document.querySelector(sel);
      if (!element) return null;
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      return {
        tagName: element.tagName.toLowerCase(),
        visible: rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden',
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        top: Math.round(rect.top),
        left: Math.round(rect.left),
        classes: Array.from(element.classList),
        id: element.id || null,
      };
    }, selector);
  }

  /**
   * Discovers and extracts all product catalog items via client-side DOM query.
   */
  static async discoverProducts(page: Page): Promise<DiscoveredProduct[]> {
    return page.evaluate(() => {
      const cards = document.querySelectorAll('.inventory_item');
      const catalog: Array<{
        index: number;
        name: string;
        description: string;
        price: number;
        buttonText: string;
      }> = [];

      cards.forEach((card, index) => {
        const nameEl = card.querySelector('.inventory_item_name');
        const descEl = card.querySelector('.inventory_item_desc');
        const priceEl = card.querySelector('.inventory_item_price');
        const btnEl = card.querySelector('button');

        catalog.push({
          index,
          name: nameEl?.textContent?.trim() || '',
          description: descEl?.textContent?.trim() || '',
          price: parseFloat(priceEl?.textContent?.replace('$', '').trim() || '0') || 0,
          buttonText: btnEl?.textContent?.trim() || '',
        });
      });

      return catalog;
    });
  }

  /**
   * Highlights a locator temporarily for visual debugging/demonstrations.
   */
  static async highlight(locator: Locator): Promise<void> {
    await locator.evaluate((el: HTMLElement) => {
      el.style.outline = '2px solid red';
    });
  }
}
