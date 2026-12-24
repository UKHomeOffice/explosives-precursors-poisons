import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppAmmoniumNitrateAtOrAbove16NitrogenPage extends basePage {
  private readonly reasonInput;
  private readonly amountInput;
  private readonly amountUnitInput;
  private readonly concentrationInput;
  private readonly homeStoreOption;
  private readonly otherStoreOption;
  private readonly storeOtherAddressInput;
  private readonly homeUseOption;
  private readonly otherUseOption;
  private readonly useOtherAddressInput;

  constructor(page: Page) {
    super(page);
    this.reasonInput = this.page.locator('#why-need-precursor').first();
    this.amountInput = this.page.locator('#how-much-precursor-amount').first();
    this.amountUnitInput = this.page.locator('#how-much-precursor-unit').first();
    this.concentrationInput = this.page.locator('#what-concentration-precursor').first();
    this.homeStoreOption = this.page.locator('#where-to-store-precursor-store-precursors-home-address-value').first();
    this.otherStoreOption = this.page.locator('#where-to-store-precursor-store-precursors-other-address-value').first();
    this.storeOtherAddressInput = this.page.locator('#store-precursors-other-address').first();
    this.homeUseOption = this.page.locator('#where-to-use-precursor-use-precursors-home-address-value').first();
    this.otherUseOption = this.page.locator('#where-to-use-precursor-use-precursors-other-address-value').first();
    this.useOtherAddressInput = this.page.locator('#precursors-use-other-address').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Ammonium nitrate at or above 16% nitrogen"
      : "Ammonium nitrate at or above 16% nitrogen";
  }


  async completeSelectedChemicalPage(reason: string, amount: string, amountUnit: string, concentration: string, storeAddress: string, useAddress: string, addressValue: string): Promise<void> {
    // await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillField(this.reasonInput, reason);
    await this.fillField(this.amountInput, amount);
    await this.amountUnitInput.selectOption(amountUnit);
    await this.fillField(this.concentrationInput, concentration);

    switch (storeAddress.toLowerCase()) {
      case 'store in uk address':
        await this.homeStoreOption.click();
        break;
      case 'store in other address':
        await this.otherStoreOption.click();
        await this.fillField(this.storeOtherAddressInput, addressValue);
        break;
    }

    switch (useAddress.toLowerCase()) {
      case 'use in uk address':
        await this.homeUseOption.click();
        break;
      case 'use in other address':
        await this.otherUseOption.click();
        await this.fillField(this.useOtherAddressInput, addressValue);
        break;
    }

    await this.clickContinueButton();
  }
}