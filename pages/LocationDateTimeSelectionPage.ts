import { Page, Locator, expect } from '@playwright/test';

export class LocationDateTimeSelectionPage {
  readonly page: Page;
  readonly locationCards: Locator;
  readonly dateCells: Locator;
  readonly availableTimeSlots: Locator;
  readonly modalContainer: Locator;
  readonly modalUnderstandButton: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // All selectors centralized here
    this.locationCards = page.locator('.location-card');
    this.dateCells = page.locator('.vc-day-content');
    this.availableTimeSlots = page.locator('.appointments__individual-appointment:visible');
    this.modalContainer = page.locator('.modal-dialogue__container');
    this.modalUnderstandButton = page.getByRole('button', { name: 'I understand' });
    this.continueButton = page.locator('[data-test="submit"]');
  }

  async selectLocationByName(locationName: string) {
    const locationCard = this.locationCards.filter({ hasText: locationName }).first();
    await expect(locationCard).toBeVisible();
    await locationCard.click();
    await expect(this.dateCells.first()).toBeVisible({ timeout: 10000 });
  }

  async getAvailableDates(): Promise<Locator[]> {
    const dateCells = this.dateCells;
    const count = await dateCells.count();
    const availableDates: Locator[] = [];
    
    for (let i = 0; i < count; i++) {
      const cell = dateCells.nth(i);
      const parentCell = cell.locator('xpath=ancestor::div[contains(@class, "vuecal__cell")]');
      const classAttr = await parentCell.getAttribute('class');
      
      if (!classAttr?.includes('disabled') && !classAttr?.includes('out-of-scope')) {
        availableDates.push(cell);
      }
    }
    return availableDates;
  }

  async selectFirstAvailableDate() {
    const availableDates = await this.getAvailableDates();
    if (availableDates.length === 0) {
      throw new Error('No available dates found');
    }
    await availableDates[0].click();
    await this.page.waitForTimeout(1000);
    await expect(this.availableTimeSlots.first()).toBeVisible({ timeout: 10000 });
  }

  async getAvailableTimeSlotsCount(): Promise<number> {
    await this.page.waitForTimeout(500);
    return await this.availableTimeSlots.count();
  }

  async selectTimeSlots(slotsToSelect: number): Promise<number> {
    const totalSlots = await this.getAvailableTimeSlotsCount();
    const slotsToTake = Math.min(slotsToSelect, totalSlots);
    
    if (slotsToTake === 0) return 0;
    
    for (let i = 0; i < slotsToTake; i++) {
      const slot = this.availableTimeSlots.nth(i);
      const radioInput = slot.locator('input[type="radio"], input[type="checkbox"]');
      await radioInput.check();
      await this.page.waitForTimeout(200);
    }
    
    await this.handleConfirmationModal();
    return slotsToTake;
  }

  async handleConfirmationModal() {
    await this.page.waitForTimeout(500);
    const isModalVisible = await this.modalContainer.isVisible().catch(() => false);
    
    if (isModalVisible) {
      await this.modalUnderstandButton.click();
      await expect(this.modalContainer).not.toBeVisible({ timeout: 5000 });
    }
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}