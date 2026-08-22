import { test } from '../src/fixtures/testFixtures';
import { TestDataLoader } from '../src/utils/testDataLoader';

test.describe('Negative Authentication Validation', () => {
  test('05-01: Locked out user receives specific locked out alert @regression', async ({
    loginPage,
  }) => {
    const lockedUser = TestDataLoader.getLockedOutUser();
    await loginPage.open();
    await loginPage.login(lockedUser.username, lockedUser.password);
    await loginPage.expectErrorMessage(
      lockedUser.expectedError || 'Epic sadface: Sorry, this user has been locked out.'
    );
  });

  const scenarios = TestDataLoader.getInvalidCredentials();
  for (const [index, scenario] of scenarios.entries()) {
    test(`05-02-${index + 1}: Data-driven validation for '${scenario.username || '<empty>'}' @regression`, async ({
      loginPage,
    }) => {
      await loginPage.open();
      await loginPage.login(scenario.username, scenario.password);
      await loginPage.expectErrorMessage(scenario.expectedError);
    });
  }
});
