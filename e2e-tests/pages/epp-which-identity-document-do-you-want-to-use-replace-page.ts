import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhichIdentityDocumentDoYouWantToUseReplacePage extends basePage {
  private readonly britishPassportInput;
  private readonly euPassportInput;
  private readonly drivingLicenceInput;

  constructor(page: Page) {
    super(page);
    this.britishPassportInput = this.page.locator('#replace-UK-passport-number').first();
    this.euPassportInput = this.page.locator('#replace-EU-passport-number').first();
    this.drivingLicenceInput = this.page.locator('#replace-driving-licence-number').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Which identity document do you want to use?"
      : "Which identity document do you want to use?";
  }

  async completeWhichIdentityDocumentDoYouWantToUseReplacePageEUPassport(passportNumber: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein');
    await this.fillField(this.euPassportInput, passportNumber);
    await this.clickContinueButton();
  }
}