import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppEnterYourLicenceNumberReplacePage extends basePage {
  private readonly byIdInput;
  private readonly byNameInput;
  private readonly byLabelInput;

  constructor(page: Page) {
    super(page);
    this.byIdInput = this.page.locator('#new-renew-licence-number, #replace-licence-number').first();
    this.byNameInput = this.page.locator('input[name="new-renew-licence-number"], input[name="replace-licence-number"]').first();
    this.byLabelInput = this.page.getByLabel('Licence number', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Enter your licence number"
      : "Enter your licence number";
  }

  async completeEnterYourLicenceNumberReplacePage(licenceNumber: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    if (await this.byIdInput.isVisible().catch(() => false)) {
      await this.fillField(this.byIdInput, licenceNumber);
    } else {
      if (await this.byNameInput.isVisible().catch(() => false)) {
        await this.fillField(this.byNameInput, licenceNumber);
      } else {
        await this.fillField(this.byLabelInput, licenceNumber);
      }
    }
    await this.clickContinueButton();
  }
}

