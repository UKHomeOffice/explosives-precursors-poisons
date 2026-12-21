import { Page, Locator } from '@playwright/test';
import { basePage } from './base-page';

export class eppYourCriminalRecordPage extends basePage {
  readonly addAnotherOffenceLink: Locator;
  constructor(page: Page) {
    super(page);
    this.addAnotherOffenceLink = this.page.getByRole('link', { name: 'Add another offence', exact: true });
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Your criminal record"
      : "Your criminal record";
  }

  async addAnotherCriminalRecord(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.addAnotherOffenceLink.click();
  }

  async reviewSummaryContinue(): Promise<void> {
    await this.clickContinueButton();
  }
}



