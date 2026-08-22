const { test, expect } = require('@playwright/test');
const { getElementMetrics } = require('../src/javascript/dynamicElements');
const { extractProductCatalog, calculateTotalPrice } = require('../src/javascript/domDiscovery');

test.describe('JavaScript Dynamic DOM & Element Discovery', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('06-01: In-browser evaluation of DOM metrics using dynamicElements.js @regression', async ({
    page,
  }) => {
    const metrics = await page.evaluate(getElementMetrics, '.shopping_cart_link');
    expect(metrics).not.toBeNull();
    expect(metrics.tagName).toBe('a');
    expect(metrics.visible).toBe(true);
    expect(metrics.width).toBeGreaterThan(0);
    expect(metrics.height).toBeGreaterThan(0);
  });

  test('06-02: Product catalog extraction and price calculation using domDiscovery.js @regression', async ({
    page,
  }) => {
    const catalog = await page.evaluate(extractProductCatalog);
    expect(catalog.length).toBe(6);
    expect(catalog[0].name).toBe('Sauce Labs Backpack');
    expect(catalog[0].price).toBe(29.99);

    const total = await page.evaluate(calculateTotalPrice, [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
    expect(total).toBeCloseTo(39.98, 2);
  });
});
