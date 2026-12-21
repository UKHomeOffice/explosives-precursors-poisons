import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppOtherNationalitiesPage extends basePage {
  private readonly nationalityInput;

  constructor(page: Page) {
    super(page);
    this.nationalityInput = this.page.locator('#new-renew-other-country-nationality').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Other nationalities"
      : "Other nationalities";
  }

  async completeOtherNationalitiesPage(nationality: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.fillField(this.nationalityInput, nationality);
    await this.clickContinueButton();
  }
}




