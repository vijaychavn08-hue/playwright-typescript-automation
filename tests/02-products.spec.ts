import { test, expect } from '../src/fixtures/testFixtures';
import { DomUtils } from '../src/utils/domUtils';

test.describe('Product Catalog & Navigation', () => {
  test('02-01: Catalog displays 6 product cards with non-empty details @smoke @regression', async ({
    loggedInPage,
  }) => {
    const cards = await loggedInPage.getProductCards();
    expect(cards.length).toBe(6);

    for (const card of cards) {
      const title = await card.getTitle();
      const price = await card.getPrice();
      const desc = await card.getDescription();

      expect(title.length).toBeGreaterThan(0);
      expect(price).toBeGreaterThan(0);
      expect(desc.length).toBeGreaterThan(0);
      await card.expectAddButtonVisible();
    }
  });

  test('02-02: Sort products by price low to high and high to low @regression', async ({
    loggedInPage,
  }) => {
    // Sort Price: Low to High
    await loggedInPage.selectSortOption('lohi');
    const pricesAsc = await loggedInPage.getAllProductPrices();
    const sortedAsc = [...pricesAsc].sort((a, b) => a - b);
    expect(pricesAsc).toEqual(sortedAsc);

    // Sort Price: High to Low
    await loggedInPage.selectSortOption('hilo');
    const pricesDesc = await loggedInPage.getAllProductPrices();
    const sortedDesc = [...pricesDesc].sort((a, b) => b - a);
    expect(pricesDesc).toEqual(sortedDesc);
  });

  test('02-03: Sort products alphabetically A to Z and Z to A @regression', async ({
    loggedInPage,
  }) => {
    // Sort Name: Z to A
    await loggedInPage.selectSortOption('za');
    const titlesDesc = await loggedInPage.getAllProductTitles();
    const sortedDesc = [...titlesDesc].sort().reverse();
    expect(titlesDesc).toEqual(sortedDesc);

    // Sort Name: A to Z
    await loggedInPage.selectSortOption('az');
    const titlesAsc = await loggedInPage.getAllProductTitles();
    const sortedAsc = [...titlesAsc].sort();
    expect(titlesAsc).toEqual(sortedAsc);
  });

  test('02-04: View product details and navigate back to inventory @smoke @regression', async ({
    loggedInPage,
    productDetailsPage,
  }) => {
    await loggedInPage.openProductDetails('Sauce Labs Backpack');
    expect(await productDetailsPage.isAt()).toBe(true);
    await productDetailsPage.expectProductName('Sauce Labs Backpack');
    await productDetailsPage.expectProductPrice(29.99);

    await productDetailsPage.backToProducts();
    await loggedInPage.expectInventoryPage();
  });

  test('02-05: Extract and validate catalog via JavaScript DOM discovery @regression', async ({
    loggedInPage,
  }) => {
    await loggedInPage.expectInventoryPage();
    const products = await DomUtils.discoverProducts(loggedInPage['page']);
    expect(products.length).toBe(6);
    expect(products[0].name).toBe('Sauce Labs Backpack');
    expect(products[0].price).toBe(29.99);
  });
});
