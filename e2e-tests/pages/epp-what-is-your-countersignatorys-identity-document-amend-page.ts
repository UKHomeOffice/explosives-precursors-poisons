import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatIsYourCountersignatorysIdentityDocumentAmendPage extends basePage {
  private readonly britishPassportInput;
  private readonly euPassportInput;
  private readonly drivingLicenceInput;

  constructor(page: Page) {
    super(page);
    this.britishPassportInput = this.page.locator('#amend-countersignatory-UK-passport-number').first();
    this.euPassportInput = this.page.locator('#amend-countersignatory-EU-passport-number').first();
    this.drivingLicenceInput = this.page.locator('#amend-countersignatory-Uk-driving-licence-number').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your countersignatory’s identity document?"
      : "What is your countersignatory’s identity document?";
  }

  async britishPassportCounterSignatoryIdentityDocumentsAmendLicence(passportNumber: string): Promise<void> {
    await this.selectCheckboxOptionWithText('British passport');
    await this.fillField(this.britishPassportInput, passportNumber);
    await this.clickContinueButton();
  }

  async EEAPassportCounterSignatoryIdentityDocumentsAmendLicence(passportNumber: string): Promise<void> {
    await this.selectCheckboxOptionWithText('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein');
    await this.fillField(this.euPassportInput, passportNumber);
    await this.clickContinueButton();
  }

  async UKDrivingLicenceCounterSignatoryIdentityDocumentsAmendLicence(drivingLicenceNumber: string): Promise<void> {
    await this.selectCheckboxOptionWithText('UK driving licence');
    await this.fillField(this.drivingLicenceInput, drivingLicenceNumber);
    await this.clickContinueButton();
  }

  async selectCounterSignatoryIdentityDocument(
    documentType: string,
    britishPassportNumber: string,
    euPassportNumber: string,
    drivingLicenceNumber: string,
  ): Promise<void> {
    if (documentType === 'British passport') {
      await this.britishPassportCounterSignatoryIdentityDocumentsAmendLicence(britishPassportNumber);
      return;
    }

    if (documentType.includes('Passport from the EU')) {
      await this.EEAPassportCounterSignatoryIdentityDocumentsAmendLicence(euPassportNumber);
      return;
    }

    await this.UKDrivingLicenceCounterSignatoryIdentityDocumentsAmendLicence(drivingLicenceNumber);
  }
}





