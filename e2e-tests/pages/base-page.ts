import { expect, Locator, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export class basePage {
  readonly page: Page;
  readonly continueButton: Locator;
  readonly errorSummaryTitle: Locator;
  readonly errorSummaryItems: Locator;
  private readonly visibleContinueButton;
  private readonly inputContinueButton;
  private readonly fallbackContinueButton;
  private readonly firstFileInput;
  readonly thereIsAProblemText: Locator;
  readonly errorSummaryList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.errorSummaryTitle = page.locator('#error-summary-title');
    this.errorSummaryItems = page.locator('.govuk-error-summary__list a');
    this.visibleContinueButton = page.locator('button:visible').filter({ hasText: /^Continue$/ }).first();
    this.inputContinueButton = page.locator("input[value='Continue']").first();
    this.fallbackContinueButton = page.getByRole('button', { name: /continue/i }).first();
    this.firstFileInput = page.locator('input[type="file"]').first();
    this.continueButton = page.getByRole('button', { name: 'Continue' }).or(page.locator("input[value='Continue']"));
    this.thereIsAProblemText = page.locator('#error-summary-title');
    this.errorSummaryList = page.locator("[class='govuk-list govuk-error-summary__list']");
  }

  async assertPageTitle(title: string) {
    const actualTitleText = await this.page.title();
    expect(actualTitleText).toContain(title);
  }

  async clickContinueButton() {
    if (await this.visibleContinueButton.isVisible().catch(() => false)) {
      await this.visibleContinueButton.click();
      return;
    }

    if (await this.inputContinueButton.isVisible().catch(() => false)) {
      await this.inputContinueButton.click();
      return;
    }

    await this.fallbackContinueButton.click();
  }

  async selectCheckboxOrRadioOptionWithText(optionText: string) {
    if (!optionText || optionText.trim() === '') {
      throw new Error('Checkbox OR Radio option text value cannot be null or blank.');
    }

    await this.page.getByRole('radio', { name: optionText, exact: true })
      .or(this.page.getByRole('checkbox', { name: optionText, exact: true })).check();
  }

  async fillField(locator: Locator, value: string) {
    await locator.clear();
    await locator.fill(value);
    await this.page.keyboard.press('Tab');
  }

  async fillByLabel(label: string, value: string) {
    const input = this.page.getByLabel(label, { exact: true }).first();
    await this.fillField(input, value);
  }

  async uploadFirstInput(filePath: string) {
    await this.firstFileInput.setInputFiles(filePath);
  }

  protected async fillAny(labels: string[], value: string) {
    for (const label of labels) {
      const control = this.page.getByLabel(label, { exact: true }).first();
      if (await control.isVisible().catch(() => false)) {
        await this.fillField(control, value);
        return;
      }
    }
  }

  protected async fillDate(day: string, month: string, year: string) {
    await this.fillAny(['Day', 'day'], day);
    await this.fillAny(['Month', 'month'], month);
    await this.fillAny(['Year', 'year'], year);
  }

  async getThereIsAProblemTextErrorText(): Promise<string | null> {
    return await this.thereIsAProblemText.textContent();
  }

  async getErrorSummaryListText(): Promise<string | null> {
    return await this.errorSummaryList.textContent();
  }

  async assertAccessibility(pageName: string, state: string) {
    const results = await this.scanForAccessibilityIssues();
    expect.soft(results.violations, `${pageName} (${state}): ${JSON.stringify(results.violations, null, 2)}`).toEqual([]);
  }

  async scanForAccessibilityIssues() {
    await this.page.waitForLoadState('load');
    await expect(this.page.getByRole('heading', { level: 1 })).toBeVisible();

    return new AxeBuilder({ page: this.page })
      .setLegacyMode()
      .withTags([
        'wcag2a',
        'wcag2aa',
      ])
      .analyze();
  }
}