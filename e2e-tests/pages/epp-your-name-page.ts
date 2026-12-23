import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppYourNamePage extends basePage {

  private readonly titleSelect;
  private readonly firstNameInput;
  private readonly middleNameInput;
  private readonly lastNameInput;

  constructor(page: Page) {
    super(page);
    this.titleSelect = this.page.getByLabel('Title', { exact: true }).first();
    this.firstNameInput = this.page.locator('#new-renew-first-name');
    this.middleNameInput = this.page.locator('#new-renew-middle-name');
    this.lastNameInput = this.page.locator('#new-renew-last-name');
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Your name"
      : "Your name";
  }

  async completeYourNamePage(titleText: string, firstName: string, middleName: string, lastName: string, option: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.titleSelect.selectOption({ label: titleText });
    await this.fillField(this.firstNameInput, firstName);
    await this.fillField(this.middleNameInput, middleName);
    await this.fillField(this.lastNameInput, lastName);
    await this.selectCheckboxOrRadioOptionWithText(option);
    await this.clickContinueButton();
  }
}




