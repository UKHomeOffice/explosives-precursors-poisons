import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppRegulatedPoisonsAmendPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Regulated poisons"
      : "Regulated poisons";
  }

  async completeRegulatedPoisonsAmendPage(value: string): Promise<boolean> {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectCheckboxOrRadioOptionWithText(value);
    await this.clickContinueButton();
    return (value || '').toLowerCase() === 'yes';
  }
}
