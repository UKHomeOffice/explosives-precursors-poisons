import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppCheckYourAnswersAmendPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Check your answers"
      : "Check your answers";
  }

  async completeCheckYourAnswersAmendPage(): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.clickContinueButton();
  }
}
