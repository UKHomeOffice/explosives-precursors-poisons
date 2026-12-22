import { Page } from '@playwright/test';
import { basePage } from './base-page';
import type { Locator } from '@playwright/test';

export class eppWhatIsYourHomeAddressReplacePage extends basePage {
  readonly line2Input: Locator;
  readonly countyInput: Locator;
  readonly postcodeInput: Locator;
  readonly countryInput: Locator;
  constructor(page: Page) {
    super(page);
    this.line2Input = this.page.getByLabel('Address line 2 (optional)', { exact: true }).first();
    this.countyInput = this.page.getByLabel('County, state, province (optional)', { exact: true }).first();
    this.postcodeInput = this.page.getByLabel('Postcode (optional)', { exact: true }).first();
    this.countryInput = this.page.getByLabel('Country of address', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your home address?"
      : "What is your home address?";
  }

  async completeWhatIsYourHomeAddressReplacePage(
    line1: string,
    line2: string,
    city: string,
    county: string,
    postcode: string,
    country: string,
  ): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillByLabel('Address line 1', line1);
    await this.fillField(this.line2Input, line2);
    await this.fillByLabel('Town or city', city);
    await this.fillField(this.countyInput, county);
    await this.fillField(this.postcodeInput, postcode);
    await this.fillField(this.countryInput, country);

    await this.clickContinueButton();
  }
}

