import { Page, Locator, expect } from '@playwright/test';

export class ConfirmationPage {
  readonly page: Page;
  readonly successMessage: Locator;
  readonly beginQuestionnaireButton: Locator;
  readonly locationName: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // All selectors centralized here
    this.successMessage = page.locator('.confirmation-msg__title');
    this.beginQuestionnaireButton = page.locator('button.basic.normal.dark', { hasText: 'Begin Medical Questionnaire' });
    this.locationName = page.getByText('QA Automation Center');
  }

  async waitForConfirmation(timeout = 15000) {
    await expect(this.successMessage).toBeVisible({ timeout });
  }

  async getSuccessMessage(): Promise<string> {
    return (await this.successMessage.textContent()) ?? '';
  }

  async verifyConfirmationPage() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.beginQuestionnaireButton).toBeVisible();
  }

  async isConfirmationVisible(): Promise<boolean> {
    return this.successMessage.isVisible().catch(() => false);
  }

  async clickBeginQuestionnaire() {
    await this.beginQuestionnaireButton.click();
  }
}