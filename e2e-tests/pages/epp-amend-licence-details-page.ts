import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppAmendLicenceDetailsPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Amend licence details"
      : "Amend licence details";
  }

  async completeAmendLicenceDetailsPage(value: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(value);
    await this.clickContinueButton();
  }
}

