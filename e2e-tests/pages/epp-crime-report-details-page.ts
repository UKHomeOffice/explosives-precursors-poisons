import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppCrimeReportDetailsPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Crime report details"
      : "Crime report details";
  }

  async completeCrimeReportDetailsPage(policeForce: string, crimeNumber: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillByLabel('Which police force did you report this to?', policeForce);
    await this.fillByLabel('Crime number', crimeNumber);
    await this.clickContinueButton();
  }
}

