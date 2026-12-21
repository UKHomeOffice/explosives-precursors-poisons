import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppUploadCertificateOfGoodConductOptionalNewPage extends basePage {
  private readonly uploadContinueButton;
  private readonly inputUploadContinueButton;

  constructor(page: Page) {
    super(page);
    this.uploadContinueButton = this.page.getByRole('button', { name: /^Continue$/i }).first();
    this.inputUploadContinueButton = this.page.locator("input[value='Continue']").first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Upload certificate of good conduct (optional)"
      : "Upload certificate of good conduct (optional)";
  }

  async completeUploadCertificateOfGoodConductOptionalNewPage(filePath: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.uploadFirstInput(filePath);
    await this.page.waitForLoadState('domcontentloaded').catch(() => undefined);

    try {
      await this.uploadContinueButton.waitFor({ state: 'visible', timeout: 5000 });
      await this.uploadContinueButton.click();
      return;
    } catch {
      // Continue with fallback when this page auto-navigates or uses input submit.
    }

    if (await this.inputUploadContinueButton.isVisible().catch(() => false)) {
      await this.inputUploadContinueButton.click();
    }
  }
}




