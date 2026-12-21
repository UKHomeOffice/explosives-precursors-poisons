import { Page } from '@playwright/test';
import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export class eppYourMedicalHistoryPage extends basePage {
  private readonly yesChoice;
  private readonly noChoice;

  constructor(page: Page) {
    super(page);
    this.yesChoice = this.page.getByRole('radio', { name: /^yes$/i }).first();
    this.noChoice = this.page.getByRole('radio', { name: /^no$/i }).first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Your medical history"
      : "Your medical history";
  }

    async completeYourMedicalHistoryPage(hasSeenDoctor: string, hasSeenDoctorOpt: string, receivedTreatment: string, receivedTreatmentOpt: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());

    const hasSeenDoctorSelector = `#new-renew-${hasSeenDoctor}-${hasSeenDoctorOpt.toLowerCase()}`;
    const receivedTreatmentSelector = `#new-renew-${receivedTreatment}-${receivedTreatmentOpt.toLowerCase()}`;

    await this.page.locator(hasSeenDoctorSelector).first().check();
    await this.page.locator(receivedTreatmentSelector).first().check();
    await this.clickContinueButton();
  }
}




