import { test, expect } from '../src/fixtures/testFixtures';
import { TestDataLoader } from '../src/utils/testDataLoader';

test.describe('Checkout & Order Completion Workflows', () => {
  const validCustomer = TestDataLoader.getValidCustomer();

  test('04-01: End-to-end checkout purchase completes successfully @smoke @regression', async ({
    loggedInPage,
    cartPage,
    checkoutPage,
    checkoutCompletePage,
  }) => {
    await loggedInPage.addProductToCart('Sauce Labs Backpack');
    await loggedInPage.openCart();
    await cartPage.expectCartPage();

    await cartPage.checkout();
    await checkoutPage.expectCheckoutStepOne();

    await checkoutPage.fillInformation(
      validCustomer.firstName,
      validCustomer.lastName,
      validCustomer.postalCode
    );
    await checkoutPage.clickContinue();

    await checkoutCompletePage.expectOverviewPage();
    await checkoutCompletePage.finishOrder();

    await checkoutCompletePage.expectOrderCompletion('Thank you for your order!');
    expect(await checkoutCompletePage.getCompleteHeader()).toBe('Thank you for your order!');
    expect(await checkoutCompletePage.getCompleteText()).toContain('Your order has been dispatched');

    await checkoutCompletePage.backHome();
    await loggedInPage.expectInventoryPage();
  });

  test('04-02: Checkout step one validates required customer information @regression', async ({
    loggedInPage,
    cartPage,
    checkoutPage,
  }) => {
    await loggedInPage.addProductToCart('Sauce Labs Bike Light');
    await loggedInPage.openCart();
    await cartPage.checkout();

    // 1. Missing first name
    const missingFirst = TestDataLoader.getMissingFirstNameCustomer();
    await checkoutPage.fillInformation(missingFirst.firstName, missingFirst.lastName, missingFirst.postalCode);
    await checkoutPage.clickContinueExpectingError();
    await checkoutPage.expectErrorMessage('Error: First Name is required');

    // 2. Missing last name
    const missingLast = TestDataLoader.getMissingLastNameCustomer();
    await checkoutPage.fillInformation(missingLast.firstName, missingLast.lastName, missingLast.postalCode);
    await checkoutPage.clickContinueExpectingError();
    await checkoutPage.expectErrorMessage('Error: Last Name is required');

    // 3. Missing postal code
    const missingZip = TestDataLoader.getMissingPostalCodeCustomer();
    await checkoutPage.fillInformation(missingZip.firstName, missingZip.lastName, missingZip.postalCode);
    await checkoutPage.clickContinueExpectingError();
    await checkoutPage.expectErrorMessage('Error: Postal Code is required');
  });

  test('04-03: Cancel button on checkout information returns to cart @regression', async ({
    loggedInPage,
    cartPage,
    checkoutPage,
  }) => {
    await loggedInPage.addProductToCart('Sauce Labs Onesie');
    await loggedInPage.openCart();
    await cartPage.checkout();

    await checkoutPage.clickCancel();
    await cartPage.expectCartPage();
  });
});
