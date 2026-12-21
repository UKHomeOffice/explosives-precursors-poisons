import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppRegulatedExplosivesPrecursorsAmendPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Regulated explosives precursors"
      : "Regulated explosives precursors";
  }

  async answerYesAmendExplosivePrecursorsOnLicence(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }

  async answerNoAmendExplosivePrecursorsOnLicence(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }

  async answerNeedToAmendExplosivePrecursors(value: string): Promise<boolean> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
    return (value || '').toLowerCase() === 'yes';
  }
}





