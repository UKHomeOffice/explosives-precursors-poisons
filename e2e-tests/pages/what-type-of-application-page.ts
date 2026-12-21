import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class whatTypeOfApplicationPage extends basePage {
  constructor(page: Page) {
    super(page);
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What type of application do you need to make? – Explosives precursors and poisons licensing'
      : 'What type of application do you need to make? – Explosives precursors and poisons licensing';
  }


  async completeWhatTypeOfApplicationDoYouNeedToMakePage(applicationType: string): Promise<void> {
    await this.selectCheckboxOptionWithText(applicationType);
    await this.clickContinueButton();
  }

  async clickApplyNewLicence(): Promise<void> {
    await this.selectCheckboxOptionWithText('Apply for a new licence');
    await this.clickContinueButton();
  }

  async clickAmendLicence(): Promise<void> {
    await this.selectCheckboxOptionWithText('Amend a licence');
    await this.clickContinueButton();
  }

  async clickRenewApplication(): Promise<void> {
    await this.selectCheckboxOptionWithText('Renew a licence');
    await this.clickContinueButton();
  }

  async clickReplaceApplication(): Promise<void> {
    await this.selectCheckboxOptionWithText('Replace a licence');
    await this.clickContinueButton();
  }
}




