/**
 * Environment and Test Configuration
 */
export const Config = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  headless: process.env.HEADLESS !== 'false',
  defaultTimeout: 30_000,
  actionTimeout: 10_000,
  navigationTimeout: 15_000,
  expectTimeout: 5_000,
} as const;
