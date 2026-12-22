import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatIsYourNameOnTheLicenceReplacePage extends basePage {
  private readonly titleSelect;
  private readonly middleNameInput;

  constructor(page: Page) {
    super(page);
    this.titleSelect = this.page.locator('#replace-title').first();
    this.middleNameInput = this.page.getByLabel('Middle names (optional)', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What is your name on the licence?"
      : "What is your name on the licence?";
  }

  async completeWhatIsYourNameOnTheLicenceReplacePage(title: string, firstName: string, middleName: string, lastName: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.titleSelect.selectOption({ label: title });
    await this.fillByLabel('First name', firstName);
    await this.fillField(this.middleNameInput, middleName);
    await this.fillByLabel('Last name', lastName);
    await this.clickContinueButton();
  }
}

