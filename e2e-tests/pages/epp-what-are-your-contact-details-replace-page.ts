import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatAreYourContactDetailsReplacePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are your contact details?"
      : "What are your contact details?";
  }

  async completeWhatAreYourContactDetailsReplacePage(phone: string, email: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillByLabel('Contact phone number', phone);
    await this.fillByLabel('Email address', email);
    await this.clickContinueButton();
  }
}

