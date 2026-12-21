import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppExplosivesPrecursorsOnYourLicenceNewPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Explosives precursors on your licence"
      : "Explosives precursors on your licence";
  }

  async addAnotherExplosivePrecursors(): Promise<void> {
    await this.clickContinueButton();
  }

  async explosiveAndPrecursorsSummary(): Promise<void> {
    await this.clickContinueButton();
  }
}

