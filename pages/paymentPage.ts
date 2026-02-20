import { Page, expect } from '@playwright/test';

export class PaymentPage {
  constructor(private page: Page) {}

  async openEnrollNow() {
  const demoBtn = this.page.getByRole('button', {name:  /enroll now/i ,
  });
  await this.page.getByRole('button', { name: 'Enroll in this course' }).click();

  await expect(this.page.getByRole('heading', { name: 'Choose Your Path' })).toBeVisible();
  await this.page.getByRole('button', { name: 'Get Started' }).click();

  await this.page.getByRole('button', { name: 'Recommended Pre-registration' }).click();

  await this.page.getByRole('button', { name: 'Secure my seat' }).click();
  await expect(this.page.locator('iframe').contentFrame().getByRole('heading', { name: 'Contact details' })).toBeVisible();
 
  await expect(this.page.locator('iframe').contentFrame().getByTestId('contactNumber')).toBeVisible();
  await this.page.locator('iframe').contentFrame().getByTestId('contactNumber').click();

  await this.page.locator('iframe').contentFrame().getByTestId('contactNumber').fill('9666207144');
  await expect(this.page.locator('iframe').contentFrame().getByTestId('title')).toBeVisible();
  await expect(this.page.locator('iframe').contentFrame().getByTestId('checkout-close')).toBeVisible();

}
}