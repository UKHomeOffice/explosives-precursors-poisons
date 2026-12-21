import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class namePageNLPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Your name – Apply for an explosives and precursor chemicals licence'
      : 'Your name – Apply for an explosives and precursor chemicals licence';
  }

  async completeYourNamePage(titleText: string, firstName: string, middleName: string, lastName: string, option: string): Promise<void> {
    const title = this.page.getByLabel('Title', { exact: true }).first();
    await title.selectOption({ label: titleText });
    await this.fillAny(['First name', 'new-renew-first-name'], firstName);
    await this.fillAny(['Middle name', 'new-renew-middle-name'], middleName);
    await this.fillAny(['Last name', 'new-renew-last-name'], lastName);
    await this.selectCheckboxOptionWithText(option);
    await this.clickContinueButton();
  }
}




