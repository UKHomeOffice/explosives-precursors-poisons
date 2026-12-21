import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppOtherNamesPage extends basePage {
  private readonly titleSelect;
  private readonly firstNameInput;
  private readonly middleNameInput;
  private readonly lastNameInput;

  constructor(page: Page) {
    super(page);
    this.titleSelect = this.page.locator('#new-renew-other-name-title').first();
    this.firstNameInput = this.page.getByLabel('First name', { exact: true }).first();
    this.middleNameInput = this.page.getByLabel('Middle names (optional)', { exact: true }).first();
    this.lastNameInput = this.page.getByLabel('Last name', { exact: true }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Other names"
      : "Other names";
  }

  async completeOtherNamesPage(
    title: string,
    firstName: string,
    middleName: string,
    lastName: string,
    startDay: string,
    startMonth: string,
    startYear: string,
  ): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());
    await this.titleSelect.selectOption({ label: title });
    await this.fillField(this.firstNameInput, firstName);
    await this.fillField(this.middleNameInput, middleName);
    await this.fillField(this.lastNameInput, lastName);
    await this.fillDate(startDay, startMonth, startYear);
    await this.clickContinueButton();
  }
}





