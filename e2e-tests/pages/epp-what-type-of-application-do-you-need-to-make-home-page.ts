import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppWhatTypeOfApplicationDoYouNeedToMakeHomePage extends basePage {
  private readonly acceptCookiesButton;
  private readonly hideCookieBannerButton;

  constructor(page: Page) {
    super(page);
    this.acceptCookiesButton = this.page.locator('#accept-cookies-button');
    this.hideCookieBannerButton = this.page.locator('#hide-cookie-banner');
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: What type of application do you need to make?"
      : "What type of application do you need to make?";
  }

  async openEPPPage(): Promise<void> {
    await this.page.goto('/');

    if (await this.acceptCookiesButton.isVisible().catch(() => false)) {
      await this.acceptCookiesButton.click();
    }

    if (await this.hideCookieBannerButton.isVisible().catch(() => false)) {
      await this.hideCookieBannerButton.click();
    }

    await this.assertPageTitle(await this.expectedPageTitle());
  }
}

