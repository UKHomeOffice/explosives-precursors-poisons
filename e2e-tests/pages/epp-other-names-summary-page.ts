import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppOtherNamesSummaryPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Other names summary"
      : "Other names summary";
  }

  async completeOtherNamesSummaryPage(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clickContinueButton();
  }
}





