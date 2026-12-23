import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatTypeOfApplicationDoYouNeedToMakePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What type of application do you need to make?"
      : "What type of application do you need to make?";
  }

  async completeWhatTypeOfApplicationDoYouNeedToMakePage(applicationType: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(applicationType);
    await this.clickContinueButton();
  }
}
