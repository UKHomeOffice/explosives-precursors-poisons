import { Page, Locator } from '@playwright/test';
import { basePage } from './base-page';

export class eppAddCriminalRecordEntryPage extends basePage {
  readonly offenceNameInput: Locator;
  readonly countryInput: Locator;
  constructor(page: Page) {
    super(page);
    this.offenceNameInput = this.page.getByLabel('Name of offence', { exact: true }).first();
    this.countryInput = this.page.getByLabel('Which country was the offence committed in?', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Add criminal record entry"
      : "Add criminal record entry";
  }

  async completeAddCriminalRecordEntryPage(offenceName: string, country: string, day: string, month: string, year: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillField(this.offenceNameInput, offenceName); 

    await this.fillField(this.countryInput, country);

    await this.fillDate(day, month, year);
    await this.clickContinueButton();
  }
}