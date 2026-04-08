import { Page, Locator, expect } from '@playwright/test';

export class MemberPortalLoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly accountButton: Locator;
  readonly loginForm: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // All selectors are centralized here
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button.submit-btn', { hasText: 'Submit' });
    this.accountButton = page.locator('span.nav-link a[href="/account"]');
    this.loginForm = page.locator('#email, #password').first();
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.emailInput).toBeVisible({ timeout: 10000 });
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    await expect(this.accountButton).toBeVisible({ timeout: 15000 });
  }

  async isLoggedIn(): Promise<boolean> {
    return this.accountButton.isVisible().catch(() => false);
  }

  async isLoggedOut(): Promise<boolean> {
    const hasLoginForm = await this.loginForm.isVisible().catch(() => false);
    const hasAccountButton = await this.accountButton.isVisible().catch(() => false);
    return hasLoginForm || !hasAccountButton;
  }
}