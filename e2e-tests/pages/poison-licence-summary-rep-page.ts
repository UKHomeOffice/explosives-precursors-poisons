import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class poisonLicenceSummaryRepPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    return (await this.page.title()) || '';
  }

  async PoisonOnLicenceSummaryRep(): Promise<void> {
    await this.clickContinueButton();
  }
}

