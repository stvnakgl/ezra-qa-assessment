import { Page, Locator, expect } from '@playwright/test';
import { StripeCards, FUTURE_EXPIRY, PAST_EXPIRY, DEFAULT_CVV, DEFAULT_POSTAL } from '../fixtures/stripe-cards';

export class PaymentPage {
  readonly page: Page;
  readonly cardNumberInput: Locator;
  readonly expiryInput: Locator;
  readonly cvcInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly promoCodeInput: Locator;
  readonly applyCodeButton: Locator;
  readonly orderTotal: Locator;
  readonly cardNumberError: Locator;
  readonly expiryError: Locator;
  readonly cvcError: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // All selectors centralized here
    this.cardNumberInput = page.locator('#payment-numberInput');
    this.expiryInput = page.locator('#payment-expiryInput');
    this.cvcInput = page.locator('#payment-cvcInput');
    this.postalCodeInput = page.locator('#payment-postalCodeInput');
    this.continueButton = page.locator('[data-test="submit"]');
    this.promoCodeInput = page.locator('#promo-promoCode');
    this.applyCodeButton = page.locator('button.b4', { hasText: 'Apply Code' });
    this.orderTotal = page.locator('.total, [class*="total"]');
    this.cardNumberError = page.locator('#Field-numberError');
    this.expiryError = page.locator('#Field-expiryError');
    this.cvcError = page.locator('#Field-cvcError');
  }

  async waitForLoad() {
    await expect(this.cardNumberInput).toBeVisible({ timeout: 10000 });
  }

  async fillCardDetails(cardNumber: string, expiry: string, cvc: string, postal: string) {
    await this.cardNumberInput.fill(cardNumber);
    await this.expiryInput.fill(expiry);
    await this.cvcInput.fill(cvc);
    await this.postalCodeInput.fill(postal);
  }

  async fillValidCard() {
    await this.fillCardDetails(StripeCards.VISA_SUCCESS, FUTURE_EXPIRY, DEFAULT_CVV, DEFAULT_POSTAL);
  }

  async fillDeclinedCard() {
    await this.fillCardDetails(StripeCards.GENERIC_DECLINE, FUTURE_EXPIRY, DEFAULT_CVV, DEFAULT_POSTAL);
  }

  async fillExpiredCard() {
    await this.fillCardDetails(StripeCards.EXPIRED_CARD, PAST_EXPIRY, DEFAULT_CVV, DEFAULT_POSTAL);
  }

  async fillInvalidCard() {
    await this.fillCardDetails(StripeCards.INVALID_CARD_NUMBER, FUTURE_EXPIRY, DEFAULT_CVV, DEFAULT_POSTAL);
  }

  async fillInsufficientFundsCard() {
    await this.fillCardDetails(StripeCards.INSUFFICIENT_FUNDS, FUTURE_EXPIRY, DEFAULT_CVV, DEFAULT_POSTAL);
  }

  async fillIncorrectCVCCard() {
    await this.fillCardDetails(StripeCards.INCORRECT_CVC, FUTURE_EXPIRY, DEFAULT_CVV, DEFAULT_POSTAL);
  }

  async getCardNumberError(): Promise<string> {
    await this.cardNumberError.waitFor({ state: 'visible', timeout: 10000 });
    return (await this.cardNumberError.textContent()) ?? '';
  }

  async getExpiryError(): Promise<string> {
    await this.expiryError.waitFor({ state: 'visible', timeout: 10000 });
    return (await this.expiryError.textContent()) ?? '';
  }

  async getCvcError(): Promise<string> {
    await this.cvcError.waitFor({ state: 'visible', timeout: 10000 });
    return (await this.cvcError.textContent()) ?? '';
  }

  async getAnyErrorMessage(): Promise<string> {
    const errors = [
      { locator: this.cardNumberError, name: 'cardNumber' },
      { locator: this.expiryError, name: 'expiry' },
      { locator: this.cvcError, name: 'cvc' },
    ];
    
    for (const error of errors) {
      const isVisible = await error.locator.isVisible().catch(() => false);
      if (isVisible) {
        return (await error.locator.textContent()) ?? '';
      }
    }
    throw new Error('No error message found');
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async isContinueDisabled(): Promise<boolean> {
    return this.continueButton.isDisabled();
  }

  async enterPromoCode(promoCode: string) {
    await this.promoCodeInput.fill(promoCode);
  }

  async clickApplyCode() {
    await this.applyCodeButton.click();
  }
}