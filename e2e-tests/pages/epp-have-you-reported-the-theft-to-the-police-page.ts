import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppHaveYouReportedTheTheftToThePolicePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Have you reported the theft to the police?"
      : "Have you reported the theft to the police?";
  }

  async completeHaveYouReportedTheTheftToThePolicePage(value: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(value);
    await this.clickContinueButton();
  }

}

