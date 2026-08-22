import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from '@playwright/test';
import { CustomWorld } from './world';

// Set global timeout for Cucumber steps
setDefaultTimeout(30_000);

Before(async function (this: CustomWorld) {
  const browserType = (process.env.BROWSER || 'chromium').toLowerCase();
  const headless = process.env.HEADLESS !== 'false';
  const baseURL = process.env.BASE_URL || 'https://www.saucedemo.com';

  switch (browserType) {
    case 'firefox':
      this.browser = await firefox.launch({ headless });
      break;
    case 'webkit':
      this.browser = await webkit.launch({ headless });
      break;
    case 'chromium':
    default:
      this.browser = await chromium.launch({ headless });
      break;
  }

  this.context = await this.browser.newContext({
    baseURL,
    viewport: { width: 1280, height: 720 },
  });

  const page = await this.context.newPage();
  this.initPages(page);
});

After(async function (this: CustomWorld, { result }) {
  if (result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
  }

  if (this.page) {
    await this.page.close();
  }
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});
