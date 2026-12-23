import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppAmendYourLicencePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Amend your licence"
      : "Amend your licence";
  }

  async completeAmendYourLicencePage(value: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(value);
    await this.clickContinueButton();
  }
}





