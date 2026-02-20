import { Page, expect } from '@playwright/test';

export class CoursePage {
  constructor(private page: Page) {}

  async openDemoDashboard() {
  const demoBtn = this.page.getByRole('button', {name: /view demo dashboard/i,
  });

  await expect(demoBtn).toBeVisible();
  await this.page.getByRole('button', { name: 'LMS preview' }).click();

//   await Promise.all([this.page.waitForURL(/dashboard/i),demoBtn.click(),
//   ]);
await this.page.getByRole('button', { name: 'View Demo Dashboard' }).click();

  await this.page.locator('#root iframe').contentFrame().locator('button').filter({ hasText: /^Play$/ }).click();
  await this.page.getByRole('button', { name: 'Next' }).click();

  await expect(this.page.getByRole('button', { name: 'Buy Course' }).nth(1)).toBeVisible();
  await this.page.getByRole('link', { name: 'Home' }).click();
  //await expect(this.page).toHaveURL(/dashboard/i);
 }

}
