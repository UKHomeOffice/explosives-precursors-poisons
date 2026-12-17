import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class uploadUKDrivingLicenceRepPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    return (await this.page.title()) || '';
  }

  async answerUKDrivingLicence(filePath: string): Promise<void> {
    await this.uploadFirstInput(filePath);
    await this.clickContinueButton();
  }
}

