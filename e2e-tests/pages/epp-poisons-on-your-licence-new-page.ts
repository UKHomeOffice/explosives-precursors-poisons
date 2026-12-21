import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppPoisonsOnYourLicenceNewPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Poisons on your licence"
      : "Poisons on your licence";
  }

  async completePoisonsOnYourLicenceNewPage(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clickContinueButton();
  }
}