import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppRegulatedExplosivesPrecursorsReplacePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Regulated explosives precursors"
      : "Regulated explosives precursors";
  }

  async answerYesAmendEPRep(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }

  async answerNoAmendEPRep(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }
}

