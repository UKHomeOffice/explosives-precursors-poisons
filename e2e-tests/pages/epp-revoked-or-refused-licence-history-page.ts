import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppRevokedOrRefusedLicenceHistoryPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Revoked or refused licence history"
      : "Revoked or refused licence history";
  }

  async addAnotherRefusal(): Promise<void> {
    await this.page.getByRole('link', { name: 'Add another refusal or revocation', exact: true }).click();
  }

  async revokedLicenceHistory(): Promise<void> {
    await this.clickContinueButton();
  }
}




