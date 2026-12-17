import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class explosivesPrecursorSummaryAmendLicencePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    return (await this.page.title()) || '';
  }

  async explosiveAndPrecursorsSummaryAmendLicence(): Promise<void> {
    await this.clickContinueButton();
  }
}

