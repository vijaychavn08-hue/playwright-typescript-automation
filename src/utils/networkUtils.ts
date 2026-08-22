import { Page, Request, Route } from '@playwright/test';

/**
 * Utility for network monitoring, route interception, and mock responses.
 */
export class NetworkUtils {
  /**
   * Tracks all HTTP requests made during an action.
   */
  static async trackRequests(
    page: Page,
    action: () => Promise<void>,
    urlPattern?: RegExp | string
  ): Promise<Request[]> {
    const requests: Request[] = [];
    const handler = (request: Request) => {
      if (!urlPattern || request.url().match(urlPattern)) {
        requests.push(request);
      }
    };

    page.on('request', handler);
    try {
      await action();
    } finally {
      page.off('request', handler);
    }
    return requests;
  }

  /**
   * Stubs or mocks a specific network route.
   */
  static async mockRoute(
    page: Page,
    urlPattern: string | RegExp,
    status: number,
    jsonBody: Record<string, unknown>
  ): Promise<void> {
    await page.route(urlPattern, async (route: Route) => {
      await route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(jsonBody),
      });
    });
  }

  /**
   * Blocks third-party analytics or media routes to speed up test execution.
   */
  static async blockMediaRoutes(page: Page): Promise<void> {
    await page.route(/\.(png|jpg|jpeg|svg|woff|woff2)$/, (route: Route) => route.abort());
  }
}
