import { test, expect } from '../src/fixtures/testFixtures';
import { TestDataLoader } from '../src/utils/testDataLoader';
import { NetworkUtils } from '../src/utils/networkUtils';

test.describe('Authentication - Login & Logout Workflows', () => {
  const validUser = TestDataLoader.getValidUser();

  test('01-01: Valid user successfully logs in and views inventory @smoke @regression', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);
    await inventoryPage.expectInventoryPage();
    await inventoryPage.header.expectAppTitle('Swag Labs');
    expect(await inventoryPage.getProductCount()).toBe(6);
  });

  test('01-02: Authenticated user successfully logs out via navigation sidebar @smoke @regression', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);
    await inventoryPage.expectInventoryPage();

    await inventoryPage.logout();
    expect(await loginPage.isAt()).toBe(true);
  });

  test('01-03: Login page renders with correct title and elements @regression', async ({
    loginPage,
  }) => {
    await loginPage.open();
    expect(await loginPage.getPageTitle()).toBe('Swag Labs');
    expect(await loginPage.isAt()).toBe(true);
  });

  test('01-04: Network request tracking during login @regression', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.open();

    const requests = await NetworkUtils.trackRequests(page, async () => {
      await loginPage.login(validUser.username, validUser.password);
      await inventoryPage.expectInventoryPage();
    });

    expect(requests.length).toBeGreaterThan(0);
  });
});
