import { Page, Locator, expect } from '@playwright/test';

export class PlanSelectionPage {
  readonly page: Page;
  readonly dobInput: Locator;
  readonly sexDropdown: Locator;
  readonly continueButton: Locator;
  readonly planCards: Locator;
  readonly planNames: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // All selectors centralized here
    this.dobInput = page.locator('#dob');
    this.sexDropdown = page.locator('.multiselect[role="combobox"]');
    this.continueButton = page.getByTestId('select-plan-submit-btn');
    this.planCards = page.locator('li[data-testid*="-encounter-card"]');
    this.planNames = page.locator('.encounter-title');
  }

  async waitForLoad() {
    await expect(this.planCards.first()).toBeVisible({ timeout: 15000 });
    await expect(this.dobInput).toBeVisible();
  }

  async enterDateOfBirth(dob: string) {
    await this.dobInput.fill(dob);
  }

  async selectSex(sex: 'Male' | 'Female') {
    await this.sexDropdown.click();
    await this.page.waitForSelector('.multiselect__content-wrapper', { state: 'visible' });
    
    if (sex === 'Male') {
      await this.page.locator('.multiselect__element', { hasText: 'Male' }).click();
    } else {
      await this.page.locator('.multiselect__element', { hasText: 'Female' }).click();
    }
  }

  async selectPlanByName(planName: string) {
    const planCard = this.planCards.filter({ hasText: planName }).first();
    await expect(planCard).toBeVisible();
    await planCard.click();
  }

  async selectFirstPlan() {
    await this.planCards.first().click();
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async isContinueEnabled(): Promise<boolean> {
    return this.continueButton.isEnabled();
  }
}