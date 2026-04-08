import { Page, Locator, expect } from '@playwright/test';

export class MemberDashboardPage {
  readonly page: Page;
  readonly bookScanButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Using data-testid for stable selector
    this.bookScanButton = page.getByTestId('book-scan-btn');
  }

  async waitForLoad() {
    await expect(this.bookScanButton).toBeVisible({ timeout: 10000 });
  }

  async clickBookScan() {
    await expect(this.bookScanButton).toBeVisible({ timeout: 10000 });
    await this.bookScanButton.click();
  }

  async isOnDashboard(): Promise<boolean> {
    return this.bookScanButton.isVisible().catch(() => false);
  }
}