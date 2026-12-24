import { Page } from '@playwright/test';
import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export class eppRegulatedExplosivesPrecursorsNewPage extends basePage {
  private readonly yesChoice;
  private readonly noChoice;

  constructor(page: Page) {
    super(page);
    this.yesChoice = this.page.locator('#new-renew-regulated-explosives-precursors-options-yes').first();
    this.noChoice = this.page.locator('#new-renew-regulated-explosives-precursors-options-no').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Regulated explosives precursors"
      : "Regulated explosives precursors";
  }

  async completeRegulatedExplosivesPrecursorsNewPage(responseRegulated: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(responseRegulated);
    await this.clickContinueButton();
  }
}