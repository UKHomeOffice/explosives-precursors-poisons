import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppEnterYourLicenceNumberRenewPage extends basePage {
  private readonly licenceNumberInput;

  constructor(page: Page) {
    super(page);
    this.licenceNumberInput = this.page.locator('#new-renew-licence-number').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Enter your licence number"
      : "Enter your licence number";
  }

  async completeEnterYourLicenceNumberRenewPage(licenceNumber: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillField(this.licenceNumberInput, licenceNumber);
    await this.clickContinueButton();
  }
}
