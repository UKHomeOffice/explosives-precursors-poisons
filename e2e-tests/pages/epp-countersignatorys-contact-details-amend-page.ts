import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppCountersignatorysContactDetailsAmendPage extends basePage {
  private readonly phoneInput;
  private readonly emailInput;

  constructor(page: Page) {
    super(page);
    this.phoneInput = this.page.locator('#amend-countersignatory-phone-number').first();
    this.emailInput = this.page.locator('#amend-countersignatory-email').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Countersignatory's contact details"
      : "Countersignatory's contact details";
  }

  async completeCountersignatorysContactDetailsAmendPage(phone: string, email: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillField(this.phoneInput, phone);
    await this.fillField(this.emailInput, email);
    await this.clickContinueButton();
  }
}
