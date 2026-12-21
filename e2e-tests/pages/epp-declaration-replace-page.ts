import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppDeclarationReplacePage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Declaration"
      : "Declaration";
  }

  async clickContinueToPayment(): Promise<void> {
    await this.clickContinueButton();
  }
}

