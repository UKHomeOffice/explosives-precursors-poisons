import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatAreYourContactDetailsAmendPage extends basePage {
  readonly phoneInput;
  readonly emailInput;
  constructor(page: Page) {
    super(page);
    this.phoneInput = this.page.getByLabel('Contact phone number', { exact: true }).first();
    this.emailInput = this.page.getByLabel('Email address', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What are your contact details?"
      : "What are your contact details?";
  }

  async completeWhatAreYourContactDetailsAmendPage(phoneValue: string, emailValue: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.fillField(this.phoneInput, phoneValue);
    await this.fillField(this.emailInput, emailValue);
    await this.clickContinueButton();
  }
}





