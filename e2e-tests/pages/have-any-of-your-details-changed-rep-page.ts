import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class haveAnyOfYourDetailsChangedRepPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    return (await this.page.title()) || '';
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

