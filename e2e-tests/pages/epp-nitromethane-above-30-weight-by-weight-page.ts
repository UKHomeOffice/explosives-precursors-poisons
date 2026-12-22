import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppNitromethaneAbove30WeightByWeightPage extends basePage {
  private readonly reasonInput;
  private readonly amountInput;
  private readonly unitSelect;
  private readonly concentrationInput;
  private readonly storeHomeOption;
  private readonly storeOtherOption;
  private readonly storeOtherAddressInput;
  private readonly useHomeOption;
  private readonly useOtherOption;
  private readonly useOtherAddressInput;

  constructor(page: Page) {
    super(page);
    this.reasonInput = this.page.locator('#why-need-precursor').first();
    this.amountInput = this.page.locator('#how-much-precursor-amount').first();
    this.unitSelect = this.page.locator('#how-much-precursor-unit').first();
    this.concentrationInput = this.page.locator('#what-concentration-precursor').first();
    this.storeHomeOption = this.page.locator('#where-to-store-precursor-store-precursors-home-address-value').first();
    this.storeOtherOption = this.page.locator('#where-to-store-precursor-store-precursors-other-address-value').first();
    this.storeOtherAddressInput = this.page.locator('#store-precursors-other-address').first();
    this.useHomeOption = this.page.locator('#where-to-use-precursor-use-precursors-home-address-value').first();
    this.useOtherOption = this.page.locator('#where-to-use-precursor-use-precursors-other-address-value').first();
    this.useOtherAddressInput = this.page.locator('#precursors-use-other-address').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Nitromethane above 30% (weight by weight)"
      : "Nitromethane above 30% (weight by weight)";
  }


  async completeNitromethaneAbove30WeightByWeightPage(reason: string, amount: string, amountUnit: string, concentration: string, storeAddress: string, useAddress: string, addressValue: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillField(this.reasonInput, reason);
    await this.fillField(this.amountInput, amount);
    const optionTexts = await this.unitSelect.locator('option').allTextContents();
    const matched = optionTexts.find((o) => o.trim().toLowerCase() === amountUnit.trim().toLowerCase()) || amountUnit;
    await this.unitSelect.selectOption({ label: matched });
    await this.fillField(this.concentrationInput, concentration);

    switch (storeAddress.toLowerCase()) {
      case 'store in uk address':
        await this.storeHomeOption.click();
        break;
      case 'store in other address':
        await this.storeOtherOption.click();
        await this.fillField(this.storeOtherAddressInput, addressValue);
        break;
    }

    switch (useAddress.toLowerCase()) {
      case 'use in uk address':
        await this.useHomeOption.click();
        break;
      case 'use in other address':
        await this.useOtherOption.click();
        await this.fillField(this.useOtherAddressInput, addressValue);
        break;
    }

    await this.clickContinueButton();
  }
}

