import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppMedicalDeclarationPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Medical declaration"
      : "Medical declaration";
  }
  async completeMedicalDeclarationPage(text: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(text);
    await this.clickContinueButton();
  }
}