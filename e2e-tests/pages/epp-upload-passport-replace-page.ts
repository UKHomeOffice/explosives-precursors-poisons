import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppUploadPassportReplacePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Upload passport"
      : "Upload passport";
  }

  async completeUploadPassportReplacePage(filePath: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.uploadFirstInput(filePath);
    await this.clickContinueButton();
  }
}

