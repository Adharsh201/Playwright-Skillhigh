import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async navigate(baseURL: string) {
    await this.page.goto(baseURL);
  }
  async login(email: string, password: string) {
    await this.page.getByRole('button', { name: 'Close' }).click();
    await this.page.getByRole('button', { name: /start learning/i }).click();
    await this.page.getByRole('button', { name: /^sign in$/i }).click();
    await this.page.getByRole('textbox', { name: 'you@example.com' }).click();

    await this.page.getByRole('textbox', { name: /you@example.com/i })
      .fill(email);
      await this.page.getByRole('textbox', { name: 'Enter secure password' }).click();

    await this.page.getByRole('textbox', { name: /Enter secure password/i })
      .fill(password);

    await this.page.getByRole('button', { name: /^Enter$/i }).click();

    await expect(this.page.getByRole('button', { name: /profile/i }))
      .toBeVisible();
  }
}
