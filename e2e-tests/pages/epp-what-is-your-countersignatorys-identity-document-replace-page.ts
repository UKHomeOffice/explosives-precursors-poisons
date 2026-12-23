import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatIsYourCountersignatorysIdentityDocumentReplacePage extends basePage {
  private readonly britishPassportInput;
  private readonly euPassportInput;
  private readonly drivingLicenceInput;

  constructor(page: Page) {
    super(page);
    this.britishPassportInput = this.page.locator('#replace-countersignatory-UK-passport-number').first();
    this.euPassportInput = this.page.locator('#replace-countersignatory-EU-passport-number').first();
    this.drivingLicenceInput = this.page.locator('#replace-countersignatory-Uk-driving-licence-number').first();
  }

    async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your countersignatory’s identity document?"
      : "What is your countersignatory’s identity document?";
  }

    async completeWhatIsYourCountersignatorysIdentityDocumentReplacePage(
    documentType: string,
    britishPassportNumber: string,
    euPassportNumber: string,
    drivingLicenceNumber: string,
  ): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    if (documentType === 'British passport') {
      await this.selectCheckboxOrRadioOptionWithText(documentType);
      await this.fillField(this.britishPassportInput, britishPassportNumber);
    }
    else if (documentType === 'Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein') {
      await this.selectCheckboxOrRadioOptionWithText(documentType);
      await this.fillField(this.euPassportInput, euPassportNumber);
    }
    else if (documentType === 'UK driving licence') {
      await this.selectCheckboxOrRadioOptionWithText(documentType);
      await this.fillField(this.drivingLicenceInput, drivingLicenceNumber);
    }
    else {
      throw new Error(`Unsupported document type: ${documentType}`);
    }
    await this.clickContinueButton();
  }
}

