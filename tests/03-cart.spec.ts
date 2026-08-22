import { test, expect } from '../src/fixtures/testFixtures';

test.describe('Shopping Cart Operations', () => {
  test('03-01: Adding products dynamically updates cart badge count @smoke @regression', async ({
    loggedInPage,
  }) => {
    await loggedInPage.header.expectCartCount(0);

    await loggedInPage.addProductToCart('Sauce Labs Backpack');
    await loggedInPage.header.expectCartCount(1);

    await loggedInPage.addProductToCart('Sauce Labs Bike Light');
    await loggedInPage.header.expectCartCount(2);
  });

  test('03-02: Removing product from inventory page updates badge count @regression', async ({
    loggedInPage,
  }) => {
    await loggedInPage.addProductToCart('Sauce Labs Backpack');
    await loggedInPage.header.expectCartCount(1);

    await loggedInPage.removeProductFromCart('Sauce Labs Backpack');
    await loggedInPage.header.expectCartCount(0);
  });

  test('03-03: Cart page correctly displays added items @smoke @regression', async ({
    loggedInPage,
    cartPage,
  }) => {
    await loggedInPage.addProductToCart('Sauce Labs Backpack');
    await loggedInPage.addProductToCart('Sauce Labs Bolt T-Shirt');

    await loggedInPage.openCart();
    await cartPage.expectCartPage();
    expect(await cartPage.getItemCount()).toBe(2);
    expect(await cartPage.hasItemNamed('Sauce Labs Backpack')).toBe(true);
    expect(await cartPage.hasItemNamed('Sauce Labs Bolt T-Shirt')).toBe(true);
  });

  test('03-04: Remove item from cart page decreases item count @smoke @regression', async ({
    loggedInPage,
    cartPage,
  }) => {
    await loggedInPage.addProductToCart('Sauce Labs Fleece Jacket');
    await loggedInPage.addProductToCart('Sauce Labs Onesie');

    await loggedInPage.openCart();
    await cartPage.expectCartPage();
    expect(await cartPage.getItemCount()).toBe(2);

    await cartPage.removeItem('Sauce Labs Fleece Jacket');
    expect(await cartPage.getItemCount()).toBe(1);
    expect(await cartPage.hasItemNamed('Sauce Labs Fleece Jacket')).toBe(false);
    expect(await cartPage.hasItemNamed('Sauce Labs Onesie')).toBe(true);
  });

  test('03-05: Continue shopping button navigates back to inventory @regression', async ({
    loggedInPage,
    cartPage,
  }) => {
    await loggedInPage.openCart();
    await cartPage.expectCartPage();

    await cartPage.continueShopping();
    await loggedInPage.expectInventoryPage();
  });
});
