import loginData from '../test-data/login-data.json';
import checkoutData from '../test-data/checkout-data.json';

export interface UserCredentials {
  username: string;
  password: string;
  expectedError?: string;
}

export interface InvalidCredentialScenario {
  username: string;
  password: string;
  expectedError: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
  expectedError?: string;
}

export class TestDataLoader {
  static getValidUser(): UserCredentials {
    return loginData.validUser;
  }

  static getLockedOutUser(): UserCredentials {
    return loginData.lockedOutUser;
  }

  static getInvalidCredentials(): InvalidCredentialScenario[] {
    return loginData.invalidCredentials;
  }

  static getValidCustomer(): CustomerInfo {
    return checkoutData.validCustomer;
  }

  static getMissingFirstNameCustomer(): CustomerInfo {
    return checkoutData.missingFirstName;
  }

  static getMissingLastNameCustomer(): CustomerInfo {
    return checkoutData.missingLastName;
  }

  static getMissingPostalCodeCustomer(): CustomerInfo {
    return checkoutData.missingPostalCode;
  }
}
