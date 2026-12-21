import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhyDoYouNeedAReplacementLicencePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Why do you need a replacement licence?"
      : "Why do you need a replacement licence?";
  }

  async licenceWasStolen(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOptionWithText('Licence was stolen');
    await this.clickContinueButton();
  }

  async licenceIsLost(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOptionWithText('Licence is lost');
    await this.clickContinueButton();
  }

  async licenceIsDamaged(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOptionWithText('Licence is damaged');
    await this.clickContinueButton();
  }
}

