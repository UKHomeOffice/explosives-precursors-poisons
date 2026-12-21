import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatAreYourContactDetailsNewPage extends basePage {
  private readonly phone;
  private readonly email;
  constructor(page: Page) {
    super(page);
    this.phone = this.page.getByLabel('Contact phone number', { exact: true }).first();
    this.email = this.page.getByLabel('Email address', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are your contact details?"
      : "What are your contact details?";
  }

  async completeWhatAreYourContactDetailsNewPage(phoneValue: string, emailValue: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.fillField(this.phone, phoneValue);
    await this.fillField(this.email, emailValue);
    await this.clickContinueButton();
  }
}




