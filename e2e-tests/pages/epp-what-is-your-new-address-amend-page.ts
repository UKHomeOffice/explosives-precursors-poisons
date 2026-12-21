import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatIsYourNewAddressAmendPage extends basePage {
  private readonly postcodeInput;
  private readonly countryTypeaheadInput;

  constructor(page: Page) {
    super(page);
    this.postcodeInput = this.page.locator('#amend-new-postcode').first();
    this.countryTypeaheadInput = this.page.locator('#amend-country').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your new address?"
      : "What is your new address?";
  }

  async completeWhatIsYourNewAddressAmendPage(
    addressLine1: string,
    addressLine2: string,
    city: string,
    countyValue: string,
    postcodeValue: string,
    countryValue: string,
    day: string,
    month: string,
    year: string,
  ): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillAny(['Address line 1', 'Address line 1 (or building name)'], addressLine1);
    await this.fillAny(['Address line 2 (optional)', 'Address line 2'], addressLine2);
    await this.fillAny(['Town or city', 'Town'], city);
    await this.fillAny(['County (optional)', 'County'], countyValue);
    if (await this.postcodeInput.isVisible().catch(() => false)) {
      await this.fillField(this.postcodeInput, postcodeValue);
    } else {
      await this.fillAny(['Postcode (optional)', 'Postcode'], postcodeValue);
    }

    if (await this.countryTypeaheadInput.isVisible().catch(() => false)) {
      await this.fillField(this.countryTypeaheadInput, countryValue);
      await this.countryTypeaheadInput.press('Tab');
    } else {
      const countryByLabel = this.page.getByLabel(/Country of address|Country/i).first();
      if (await countryByLabel.isVisible().catch(() => false)) {
        await this.fillField(countryByLabel, countryValue);
        await countryByLabel.press('Tab');
      }
    }

    await this.fillDate(day, month, year);

    await this.clickContinueButton();
  }
}





