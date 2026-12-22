import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppThalliumAndItsSaltsPage extends basePage {
  private readonly reasonInput;
  private readonly amountInput;
  private readonly unitSelect;
  private readonly compoundInput;
  private readonly concentrationInput;
  private readonly storeHomeOption;
  private readonly storeOtherOption;
  private readonly storageAddressInput;
  private readonly useHomeOption;
  private readonly useOtherOption;
  private readonly usageAddressInput;

  constructor(page: Page) {
    super(page);
    this.reasonInput = this.page.locator('#why-need-poison').first();
    this.amountInput = this.page.locator('#how-much-poison-amount').first();
    this.unitSelect = this.page.locator('#how-much-poison-unit').first();
    this.compoundInput = this.page.locator('#compound-or-salt').first();
    this.concentrationInput = this.page.locator('#what-concentration-poison').first();
    this.storeHomeOption = this.page.locator('#where-to-store-poison-store-poison-home-address-value').first();
    this.storeOtherOption = this.page.locator('#where-to-store-poison-store-poison-other-address-value').first();
    this.storageAddressInput = this.page.locator('#poison-store-other-address').first();
    this.useHomeOption = this.page.locator('#where-to-use-poison-use-poison-home-address').first();
    this.useOtherOption = this.page.locator('#where-to-use-poison-use-poison-other-address-value').first();
    this.usageAddressInput = this.page.locator('#poison-use-other-address').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Thallium and its salts"
      : "Thallium and its salts";
  }

  async completeThalliumAndItsSaltsPage(reason: string, amount: string, amountUnit: string, compoundOrSalt: string, concentration: string, storeAddress: string, useAddress: string, addressValue: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillField(this.reasonInput, reason);
    await this.fillField(this.amountInput, amount);
    const optionTexts = await this.unitSelect.locator('option').allTextContents();
    const matched = optionTexts.find((o) => o.trim().toLowerCase() === amountUnit.trim().toLowerCase()) || amountUnit;
    await this.unitSelect.selectOption({ label: matched });
    await this.fillField(this.compoundInput, compoundOrSalt);
    await this.fillField(this.concentrationInput, concentration);

    switch (storeAddress.toLowerCase()) {
      case 'store in uk address':
        await this.storeHomeOption.click();
        break;
      case 'store in other address':
        await this.storeOtherOption.click();
        await this.fillField(this.storeOtherOption, addressValue);
        break;
    }

    switch (useAddress.toLowerCase()) {
      case 'use in uk address':
        await this.useHomeOption.click();
        break;
      case 'use in other address':
        await this.useOtherOption.click();
        await this.fillField(this.usageAddressInput, addressValue);
        break;
    }

    await this.clickContinueButton();
  }
}

