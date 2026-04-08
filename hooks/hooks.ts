import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { validateCredentials } from '../config/credentials';

export let browser: Browser;
export let context: BrowserContext;
export let page: Page;

setDefaultTimeout(60000);

Before(async function () {
  // Validate credentials before running tests
  validateCredentials();
  
  browser = await chromium.launch({
    headless: process.env.HEADED !== 'true',
    slowMo: process.env.HEADED === 'true' ? 150 : 0,
  });
  context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: true,
  });
  page = await context.newPage();
});

After(async function () {
  await page.close();
  await context.close();
  await browser.close();
});