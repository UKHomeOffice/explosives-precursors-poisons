import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class criminalRecordSummaryEppNLPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Your criminal record"
      : "Your criminal record";
  }

  async addAnotherCriminalRecord(): Promise<void> {
    await this.page.getByRole('link', { name: 'Add another offence', exact: true }).click();
  }

  async reviewSummaryContinue(): Promise<void> {
    await this.clickContinueButton();
  }
}



