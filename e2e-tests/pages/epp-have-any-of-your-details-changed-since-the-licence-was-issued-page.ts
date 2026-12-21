import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Have any of your details changed since the licence was issued?"
      : "Have any of your details changed since the licence was issued?";
  }

  async answerYesHaveDetailsChanged(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }

  async answerNoHaveDetailsChanged(value: string): Promise<void> {
    await this.selectCheckboxOptionWithText(value);
    await this.clickContinueButton();
  }
}

