import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppUploadCertificateOfGoodConductOptionalReplacePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Upload certificate of good conduct (optional)"
      : "Upload certificate of good conduct (optional)";
  }

  async answerCertificateOfGoodConduct(filePath: string): Promise<void> {
    await this.uploadFirstInput(filePath);
    await this.clickContinueButton();
  }
}

