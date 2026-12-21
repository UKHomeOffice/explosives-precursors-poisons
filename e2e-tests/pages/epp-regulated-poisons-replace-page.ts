import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppRegulatedPoisonsReplacePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Regulated poisons"
      : "Regulated poisons";
  }

  async answerYesRegulatedPoison(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }

  async answerNoRegulatedPoison(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }
}

