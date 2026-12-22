import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatIsYourNewNameAmendPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your new name?"
      : "What is your new name?";
  }

  async completeWhatIsYourNewNameAmendPage(
    titleValue: string,
    firstName: string,
    middleName: string,
    lastName: string,
    day: string,
    month: string,
    year: string,
  ): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    const title = this.page.getByLabel('Title', { exact: true }).first();
    await title.selectOption({ label: titleValue });
    await this.fillAny(['First name'], firstName);
    await this.fillAny(['Middle names (optional)', 'Middle name'], middleName);
    await this.fillAny(['Last name'], lastName);
    await this.fillDate(day, month, year);
    await this.clickContinueButton();
  }
}

