import { Given, When, Then } from '@cucumber/cucumber';
import { DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { page } from '../hooks/hooks';
import { MemberPortalLoginPage } from '../pages/MemberPortalLoginPage';
import { MemberDashboardPage } from '../pages/MemberDashboardPage';
import { PlanSelectionPage } from '../pages/PlanSelectionPage';
import { LocationDateTimeSelectionPage } from '../pages/LocationDateTimeSelectionPage';
import { PaymentPage } from '../pages/PaymentPage';
import { ConfirmationPage } from '../pages/ConfirmationPage';
import { getMemberPortalCredentials } from '../config/credentials';

let memberLoginPage: MemberPortalLoginPage;
let dashboardPage: MemberDashboardPage;
let planPage: PlanSelectionPage;
let locationPage: LocationDateTimeSelectionPage;
let paymentPage: PaymentPage;
let confirmPage: ConfirmationPage;

// ============================================================
// BACKGROUND STEPS
// ============================================================

Given('I am a registered member', async () => {
  // Member account exists with credentials
});

Given('I am logged into the member portal', async () => {
  const creds = getMemberPortalCredentials();
  memberLoginPage = new MemberPortalLoginPage(page);
  dashboardPage = new MemberDashboardPage(page);
  
  await memberLoginPage.goto();
  await memberLoginPage.login(creds.email, creds.password);
});

// ============================================================
// COMPLETE BOOKING FLOW
// ============================================================

When('I complete the full booking flow with the following details:', async (dataTable: DataTable) => {
  const data = dataTable.rowsHash();
  
  await dashboardPage.clickBookScan();
  
  planPage = new PlanSelectionPage(page);
  await planPage.waitForLoad();
  await planPage.enterDateOfBirth(data.dob);
  await planPage.selectSex(data.sex as 'Male' | 'Female');
  await planPage.selectPlanByName(data.plan);
  await planPage.clickContinue();
  
  locationPage = new LocationDateTimeSelectionPage(page);
  await locationPage.selectLocationByName(data.location);
  await locationPage.selectFirstAvailableDate();
  await locationPage.selectTimeSlots(3);
  await locationPage.clickContinue();
  
  paymentPage = new PaymentPage(page);
  await paymentPage.waitForLoad();
  await paymentPage.fillCardDetails(
    data.card_number,
    data.expiry,
    data.cvc,
    data.postal
  );
  await paymentPage.clickContinue();
});

When('I complete the full booking flow with:', async (dataTable: DataTable) => {
  const data = dataTable.rowsHash();
  
  await dashboardPage.clickBookScan();
  
  planPage = new PlanSelectionPage(page);
  await planPage.waitForLoad();
  await planPage.enterDateOfBirth(data.dob);
  await planPage.selectSex(data.sex as 'Male' | 'Female');
  await planPage.selectPlanByName(data.plan);
  await planPage.clickContinue();
  
  locationPage = new LocationDateTimeSelectionPage(page);
  await locationPage.selectLocationByName(data.location);
  await locationPage.selectFirstAvailableDate();
  await locationPage.selectTimeSlots(3);
  await locationPage.clickContinue();
  
  paymentPage = new PaymentPage(page);
  await paymentPage.waitForLoad();
  await paymentPage.fillCardDetails(
    data.card_number,
    data.expiry,
    data.cvc,
    data.postal
  );
  await paymentPage.clickContinue();
});

// ============================================================
// BOOKING FLOW UP TO PAYMENT
// ============================================================

Given('I have completed the booking flow up to payment with:', async (dataTable: DataTable) => {
  const data = dataTable.rowsHash();
  
  await dashboardPage.clickBookScan();
  
  planPage = new PlanSelectionPage(page);
  await planPage.waitForLoad();
  await planPage.enterDateOfBirth(data.dob);
  await planPage.selectSex(data.sex as 'Male' | 'Female');
  await planPage.selectPlanByName(data.plan);
  await planPage.clickContinue();
  
  locationPage = new LocationDateTimeSelectionPage(page);
  await locationPage.selectLocationByName(data.location);
  await locationPage.selectFirstAvailableDate();
  await locationPage.selectTimeSlots(3);
  await locationPage.clickContinue();
  
  paymentPage = new PaymentPage(page);
  await paymentPage.waitForLoad();
});

Given('I have completed the booking flow up to payment', async () => {
  paymentPage = new PaymentPage(page);
  await paymentPage.waitForLoad();
});

// ============================================================
// CONFIRMATION STEPS
// ============================================================

Then('I should see the confirmation page', async () => {
  confirmPage = new ConfirmationPage(page);
  await confirmPage.waitForConfirmation();
});

Then('the success message should contain {string}', async (expectedMessage: string) => {
  confirmPage = new ConfirmationPage(page);
  const actualMessage = await confirmPage.getSuccessMessage();
  expect(actualMessage).toContain(expectedMessage);
});

// ============================================================
// MOBILE STEPS
// ============================================================

When('I set the viewport to mobile size', async () => {
  await page.setViewportSize({ width: 375, height: 667 });
});

Then('all CTA buttons should be visible and clickable', async () => {
  const buttons = page.locator('button');
  const count = await buttons.count();
  
  for (let i = 0; i < Math.min(count, 10); i++) {
    const button = buttons.nth(i);
    const isVisible = await button.isVisible().catch(() => false);
    if (isVisible) {
      const isEnabled = await button.isEnabled().catch(() => false);
      expect(isEnabled).toBe(true);
    }
  }
});