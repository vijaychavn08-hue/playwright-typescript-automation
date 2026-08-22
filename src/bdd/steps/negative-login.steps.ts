import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

When(
  'I attempt to login with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  }
);

Then(
  'I should see the login error message {string}',
  async function (this: CustomWorld, expectedError: string) {
    await this.loginPage.expectErrorMessage(expectedError);
  }
);
