import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class changeInHomeAddressAmendLicencePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Change in home address"
      : "Change in home address";
  }

  async answerYesAmendHomeAddressOnLicence(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }

  async answerNoAmendHomeAddressOnLicence(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }
}

