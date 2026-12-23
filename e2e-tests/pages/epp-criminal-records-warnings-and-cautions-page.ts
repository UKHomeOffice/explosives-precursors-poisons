import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppCriminalRecordsWarningsAndCautionsPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Criminal records, warnings and cautions"
      : "Criminal records, warnings and cautions";
  }

  async completeCriminalRecordsWarningsAndCautionsPage(option: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(option);
    await this.clickContinueButton();
  }
}
