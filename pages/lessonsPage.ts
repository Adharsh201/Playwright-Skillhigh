import { Page } from '@playwright/test';

export class LessonsPage {
  constructor(private page: Page) {}

  async openStartCourse() {
  await this.page.getByRole('button', { name: 'Start Course' }).nth(3).click();
  await this.page.getByRole('button', { name: 'Start Learning' }).click();
  await this.page.locator('#root iframe').contentFrame().locator('button').filter({ hasText: /^Play$/ }).click();
  await this.page.getByRole('button', { name: 'Next' }).click();
  await this.page.locator('#root iframe').contentFrame().locator('button').filter({ hasText: /^Play$/ }).click();
  await this.page.getByRole('button', { name: 'Previous' }).click();
  await this.page.getByRole('button', { name: 'Go back' }).click();
}
}