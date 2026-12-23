import { Page } from '@playwright/test';
import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export class eppRegulatedPoisonsNewPage extends basePage {
  private readonly yesChoice;
  private readonly noChoice;

  constructor(page: Page) {
    super(page);
    this.yesChoice = this.page.locator('#new-renew-poisons-options-yes').first();
    this.noChoice = this.page.locator('#new-renew-poisons-options-no').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Regulated poisons"
      : "Regulated poisons";
  }

  async completeRegulatedPoisonsNewPage(responseRegulated: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(responseRegulated);
    await this.clickContinueButton();
  }
}
