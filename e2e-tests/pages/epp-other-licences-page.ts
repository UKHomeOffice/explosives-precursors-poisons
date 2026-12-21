import { Page } from '@playwright/test';
import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export class eppOtherLicencesPage extends basePage {
  private readonly yesChoice;
  private readonly noChoice;

  constructor(page: Page) {
    super(page);
    this.yesChoice = this.page.getByRole('radio', { name: /^yes$/i }).first();
    this.noChoice = this.page.getByRole('radio', { name: /^no$/i }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Other licences"
      : "Other licences";
  }


  async completeOtherLicencesPage(firearmsLicence: string, firearmsOpt: string, shotgunLicence: string, shotgunOpt: string, refusedLicence: string, refusedOpt: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());

    const firearmsSelector = `input[type="radio"][name*="${firearmsLicence}"][value="${firearmsOpt.toLowerCase()}"]`;
    const shotgunSelector = `input[type="radio"][name*="${shotgunLicence}"][value="${shotgunOpt.toLowerCase()}"]`;
    const refusedSelector = `input[type="radio"][name*="${refusedLicence}"][value="${refusedOpt.toLowerCase()}"]`;

    await this.page.locator(firearmsSelector).first().check();
    await this.page.locator(shotgunSelector).first().check();
    await this.page.locator(refusedSelector).first().check();
    await this.clickContinueButton();
  }
}
