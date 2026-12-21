import { Page, Locator } from '@playwright/test';
import { basePage } from './base-page';

export class eppRevokedOrRefusedLicenceHistoryPage extends basePage {

  readonly addAnotherRefusalLink: Locator
  constructor(page: Page) {
    super(page);
    this.addAnotherRefusalLink = this.page.getByRole('link', { name: 'Add another refusal or revocation', exact: true })
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Revoked or refused licence history"
      : "Revoked or refused licence history";
  }

  async addAnotherRefusal(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.addAnotherRefusalLink.click();
  }

  async revokedLicenceHistory(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clickContinueButton();
  }
}




