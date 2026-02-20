import { Page } from '@playwright/test';

export class ResumePage {
  constructor(private page: Page) {}

  async openResume() {

  await this.page.getByRole('button', { name: 'Start Course' }).nth(3).click(); 
  await this.page.getByRole('link', { name: 'Resume' }).click();
  await this.page.getByRole('textbox', { name: 'First Name' }).click();
  await this.page.getByRole('textbox', { name: 'First Name' }).fill('adharsh');
  await this.page.getByRole('textbox', { name: 'Last Name' }).click();
  await this.page.getByRole('textbox', { name: 'Last Name' }).fill('donthagani');
  await this.page.getByRole('textbox', { name: 'example@gmail.com' }).click();
  await this.page.getByRole('textbox', { name: 'example@gmail.com' }).fill('aadarshaadhi2001@gmail.com');
  await this.page.getByRole('textbox', { name: 'Mobile number' }).click();
  await this.page.getByRole('textbox', { name: 'Mobile number' }).fill('9666207144');
  await this.page.getByRole('textbox', { name: 'AWS Bedrock, RAG, TypeScript' }).click();
  await this.page.getByRole('textbox', { name: 'AWS Bedrock, RAG, TypeScript' }).fill('javascript,typescript,java,playwright,selenium,cicd pipeline,docker,git,manual testing');
  await this.page.getByRole('textbox', { name: 'Smart RAG Assistant - Built a' }).click();
  await this.page.getByRole('textbox', { name: 'Organized monthly tech' }).click();
  await this.page.getByRole('textbox', { name: 'Organized monthly tech' }).fill('sdasdssgrger');


  }
}