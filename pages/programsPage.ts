import { Page, expect } from '@playwright/test';

export class ProgramsPage {
  constructor(private page: Page) {}

  async openPrograms(): Promise<void> {
    await this.page.getByRole('button', { name: /programs/i }).click();
  }

  async openCyberSecurity() {
    await this.page.getByRole('button',{name :/Cyber Security/i }).first().click();

    await expect(this.page.getByRole('heading', { name: 'Cyber Security' })).toBeVisible();
  }
}
