import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppYourNamePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Your name"
      : "Your name";
  }

  async completeYourNamePage(titleText: string, firstName: string, middleName: string, lastName: string, option: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());
    await this.fillAny(['First name', 'new-renew-first-name'], firstName);
    await this.fillAny(['Middle name', 'new-renew-middle-name'], middleName);
    await this.fillAny(['Last name', 'new-renew-last-name'], lastName);
    await this.selectCheckboxOptionWithText(option);
    await this.clickContinueButton();
  }
}




