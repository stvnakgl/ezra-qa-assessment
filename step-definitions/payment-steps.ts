import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { page } from '../hooks/hooks';
import { PaymentPage } from '../pages/PaymentPage';

let paymentPage: PaymentPage;

// ============================================================
// PAYMENT ENTRY STEPS
// ============================================================

When('I enter card details:', async (dataTable) => {
  const data = dataTable.rowsHash();
  paymentPage = new PaymentPage(page);
  await paymentPage.fillCardDetails(
    data.card_number,
    data.expiry,
    data.cvc,
    data.postal
  );
});

When('I enter valid payment details', async () => {
  paymentPage = new PaymentPage(page);
  await paymentPage.fillValidCard();
});

When('I enter declined card details', async () => {
  paymentPage = new PaymentPage(page);
  await paymentPage.fillDeclinedCard();
});

When('I enter expired card details', async () => {
  paymentPage = new PaymentPage(page);
  await paymentPage.fillExpiredCard();
});

When('I enter an invalid card number', async () => {
  paymentPage = new PaymentPage(page);
  await paymentPage.fillInvalidCard();
});

When('I enter insufficient funds card details', async () => {
  paymentPage = new PaymentPage(page);
  await paymentPage.fillInsufficientFundsCard();
});

When('I enter incorrect CVC card details', async () => {
  paymentPage = new PaymentPage(page);
  await paymentPage.fillIncorrectCVCCard();
});

// ============================================================
// BUTTON ACTIONS
// ============================================================

When('I click Continue', async () => {
  await paymentPage.clickContinue();
});

// ============================================================
// ERROR VALIDATION STEPS
// ============================================================

Then('I should see a {string} error message containing {string}', 
  async (errorField: string, expectedMessage: string) => {
    let errorText: string;
    
    switch (errorField) {
      case 'card':
        errorText = await paymentPage.getCardNumberError();
        break;
      case 'expiry':
        errorText = await paymentPage.getExpiryError();
        break;
      case 'cvc':
        errorText = await paymentPage.getCvcError();
        break;
      default:
        errorText = await paymentPage.getAnyErrorMessage();
    }
    
    expect(errorText).toBe(expectedMessage);
  }
);

Then('I should not be taken to the confirmation page', async () => {
  const isConfirmed = await page.locator('.confirmation-msg__title')
    .isVisible()
    .catch(() => false);
  expect(isConfirmed).toBe(false);
});

Then('the Continue button should be disabled', async () => {
  const isDisabled = await paymentPage.isContinueDisabled();
  expect(isDisabled).toBe(true);
});