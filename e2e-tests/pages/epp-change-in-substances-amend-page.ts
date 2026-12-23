import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppChangeInSubstancesAmendPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Change in substances"
      : "Change in substances";
  }

  async completeChangeInSubstancesAmendPage(value: string): Promise<boolean> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(value);
    await this.clickContinueButton();
    return (value || '').toLowerCase() === 'yes';
  }
}
