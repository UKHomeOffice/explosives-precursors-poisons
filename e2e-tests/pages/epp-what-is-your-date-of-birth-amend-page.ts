import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatIsYourDateOfBirthAmendPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your date of birth?"
      : "What is your date of birth?";
  }

  async answerDobLicence(day: string, month: string, year: string): Promise<void> {
    await this.fillDate(day, month, year);
    await this.clickContinueButton();
  }
}

