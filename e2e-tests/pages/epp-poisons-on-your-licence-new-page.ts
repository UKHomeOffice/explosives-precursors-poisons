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

  async addAnotherPoison(): Promise<void> {
    await this.page.getByRole('link', { name: 'Add another explosives precursors', exact: true }).click();
  }

  async PoisonOnLicenceSummary(): Promise<void> {
    await this.clickContinueButton();
  }
}

