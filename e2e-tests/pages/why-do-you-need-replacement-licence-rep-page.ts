import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class whyDoYouNeedReplacementLicenceRepPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    return (await this.page.title()) || '';
  }

  async licenceWasStolen(): Promise<void> {
    await this.selectCheckboxOptionWithText('Licence was stolen');
    await this.clickContinueButton();
  }

  async licenceIsLost(): Promise<void> {
    await this.selectCheckboxOptionWithText('Licence is lost');
    await this.clickContinueButton();
  }

  async licenceIsDamaged(): Promise<void> {
    await this.selectCheckboxOptionWithText('Licence is damaged');
    await this.clickContinueButton();
  }

  async licenceIsDestroyed(): Promise<void> {
    await this.selectCheckboxOptionWithText('Licence is destroyed');
    await this.clickContinueButton();
  }
}

