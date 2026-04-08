import { Given, When, Then } from '@cucumber/cucumber';
import { DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { page } from '../hooks/hooks';
import { MemberDashboardPage } from '../pages/MemberDashboardPage';
import { PlanSelectionPage } from '../pages/PlanSelectionPage';
import { LocationDateTimeSelectionPage } from '../pages/LocationDateTimeSelectionPage';
import { PaymentPage } from '../pages/PaymentPage';

let dashboardPage: MemberDashboardPage;
let planPage: PlanSelectionPage;
let locationPage: LocationDateTimeSelectionPage;
let paymentPage: PaymentPage;
let currentPage: string = 'plan';

// ============================================================
// HELPER: Complete fields based on data table
// ============================================================

When('I complete the following fields:', async (dataTable: DataTable) => {
  const data = dataTable.rowsHash();
  
  // Plan Selection Page fields
  if (data.dob !== undefined || data.sex !== undefined || data.plan !== undefined) {
    planPage = new PlanSelectionPage(page);
    currentPage = 'plan';
    
    if (data.dob && data.dob.trim() !== '') {
      await planPage.enterDateOfBirth(data.dob);
    }
    if (data.sex && data.sex.trim() !== '') {
      await planPage.selectSex(data.sex as 'Male' | 'Female');
    }
    if (data.plan && data.plan.trim() !== '') {
      await planPage.selectPlanByName(data.plan);
    }
    
    // If all fields are filled, click Continue to go to location page
    if (data.dob && data.sex && data.plan) {
      await planPage.clickContinue();
      currentPage = 'location';
      locationPage = new LocationDateTimeSelectionPage(page);
      await page.waitForTimeout(1000);
    }
  }
  
  // Location Selection Page fields
  if (data.location !== undefined && currentPage === 'location') {
    if (data.location && data.location.trim() !== '') {
      await locationPage.selectLocationByName(data.location);
      await page.waitForTimeout(1000);
    }
    
    if (data.date !== undefined) {
      if (data.date && data.date.trim() !== '' && data.date === 'first') {
        await locationPage.selectFirstAvailableDate();
        await page.waitForTimeout(1000);
      }
    }
    
    if (data.time_slots !== undefined) {
      if (data.time_slots && data.time_slots.trim() !== '') {
        await locationPage.selectTimeSlots(3);
        await page.waitForTimeout(1000);
      }
    }
  }
});

When('I click Continue on the current page', async () => {
  if (currentPage === 'plan') {
    await planPage.clickContinue();
  } else if (currentPage === 'location') {
    await locationPage.clickContinue();
  }
});

Then('I should see a validation error for {string}', async (errorField: string) => {
  const errorFields = errorField.split(',').map(f => f.trim());
  
  for (const field of errorFields) {
    let errorLocator;
    
    switch (field) {
      case 'dob':
        errorLocator = page.locator('#dob ~ [class*="error"], [data-error="dob"]');
        break;
      case 'sex':
        errorLocator = page.locator('.multiselect ~ [class*="error"]');
        break;
      case 'plan':
        errorLocator = page.locator('[class*="error"]:has-text("plan")');
        break;
      case 'location':
        errorLocator = page.locator('[class*="error"]:has-text("location")');
        break;
      case 'date':
        errorLocator = page.locator('[class*="error"]:has-text("date")');
        break;
      case 'time_slots':
        errorLocator = page.locator('[class*="error"]:has-text("time")');
        break;
      default:
        errorLocator = page.locator('[class*="error"], [role="alert"]');
    }
    
    const isVisible = await errorLocator.isVisible().catch(() => false);
    expect(isVisible).toBe(true);
  }
});

Then('I should remain on the current page', async () => {
  if (currentPage === 'plan') {
    await expect(planPage.planCards.first()).toBeVisible();
  } else if (currentPage === 'location') {
    await expect(page.locator('.location-card').first()).toBeVisible();
  }
});

// ============================================================
// PROMO CODE STEPS
// ============================================================

When('I enter promo code {string}', async (promoCode: string) => {
  paymentPage = new PaymentPage(page);
  await paymentPage.enterPromoCode(promoCode);
});

When('I click Apply Code', async () => {
  await paymentPage.clickApplyCode();
});

Then('I should see a message about the promo code', async () => {
  const promoMessage = page.locator('[class*="promo-message"], [class*="code-message"]');
  const isVisible = await promoMessage.isVisible().catch(() => false);
  expect(isVisible).toBe(true);
});

// ============================================================
// CLICK BOOK A SCAN
// ============================================================

When('I click {string} from the dashboard', async (buttonName: string) => {
  dashboardPage = new MemberDashboardPage(page);
  if (buttonName === 'Book a scan') {
    await dashboardPage.clickBookScan();
  }
});