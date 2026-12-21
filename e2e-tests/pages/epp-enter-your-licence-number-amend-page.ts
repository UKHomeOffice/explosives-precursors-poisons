import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppEnterYourLicenceNumberAmendPage extends basePage {
  private readonly licenceNumberInput;

  constructor(page: Page) {
    super(page);
    this.licenceNumberInput = this.page.locator('#amend-licence-number').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Enter your licence number"
      : "Enter your licence number";
  }

  async completeEnterYourLicenceNumberAmendPage(licenceNumber: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.fillField(this.licenceNumberInput, licenceNumber);
    await this.clickContinueButton();
  }
}

