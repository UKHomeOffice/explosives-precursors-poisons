import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppUploadYourMedicalFormOptionalPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Upload your medical form (optional)"
      : "Upload your medical form (optional)";
  }

  async uploadMedicalFormEpp(filePath: string): Promise<void> {
    await this.uploadFirstInput(filePath);
    await this.clickContinueButton();
  }
}





