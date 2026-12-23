import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhichIdentityDocumentDoYouWantToUseNewPage extends basePage {
  private readonly euPassportInput;
  private readonly passportNumberLabelInput;
  private readonly drivingLicenceLabelInput;

  constructor(page: Page) {
    super(page);
    this.euPassportInput = this.page.locator('#new-renew-EU-passport-number').first();
    this.passportNumberLabelInput = this.page.getByLabel('What is your passport number?', { exact: true }).first();
    this.drivingLicenceLabelInput = this.page.getByLabel('What is your driving licence number?', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Which identity document do you want to use?"
      : "Which identity document do you want to use?";
  }

  async completeIdentityDocBritishPassport(passportNumber: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectCheckboxOrRadioOptionWithText('British passport');
    await this.fillField(this.passportNumberLabelInput, passportNumber);
    await this.clickContinueButton();
  }

  async completeIdentityDocEU(passportNumber: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein');
    if (await this.euPassportInput.count()) {
      await this.fillField(this.euPassportInput, passportNumber);
    } else {
      await this.fillField(this.passportNumberLabelInput, passportNumber);
    }
    await this.clickContinueButton();
  }

  async completeIdentityUKDrivingLicence(drivingLicenceNumber: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText('UK driving licence');
    await this.fillField(this.drivingLicenceLabelInput, drivingLicenceNumber);
    await this.clickContinueButton();
  }
}




