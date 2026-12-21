import { expect, Locator, Page } from '@playwright/test';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export class basePage {
  readonly page: Page;
  readonly continueButton: Locator;
  private readonly pageTitle;
  private readonly visibleContinueButton;
  private readonly inputContinueButton;
  private readonly fallbackContinueButton;
  private readonly firstFileInput;
  private readonly yesRadio;
  private readonly noRadio;
  private readonly firstRadioInput;
  private readonly firstCheckboxInput;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('h1');
    this.visibleContinueButton = page.locator('button:visible').filter({ hasText: /^Continue$/ }).first();
    this.inputContinueButton = page.locator("input[value='Continue']").first();
    this.fallbackContinueButton = page.getByRole('button', { name: /continue/i }).first();
    this.firstFileInput = page.locator('input[type="file"]').first();
    this.yesRadio = page.getByRole('radio', { name: /^yes$/i }).first();
    this.noRadio = page.getByRole('radio', { name: /^no$/i }).first();
    this.firstRadioInput = page.locator('input[type="radio"]').first();
    this.firstCheckboxInput = page.locator('input[type="checkbox"]').first();
    this.continueButton = page.getByRole('button', { name: 'Continue' }).or(page.locator("input[value='Continue']"));
  }

  async assertPageTitleContains(titleText: string) {
    await expect(this.pageTitle).toContainText(titleText);
  }

  async assertPageTitle(page: Page, title: string) {
    await expect(page).toHaveTitle(title + ' – GOV.UK');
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

  static async clickContinueOn(page: Page) {
    const visibleContinueButton = page.locator('button:visible').filter({ hasText: /^Continue$/ }).first();
    if (await visibleContinueButton.isVisible().catch(() => false)) {
      await visibleContinueButton.click();
      return;
    }

    const inputContinueButton = page.locator("input[value='Continue']").first();
    if (await inputContinueButton.isVisible().catch(() => false)) {
      await inputContinueButton.click();
      return;
    }

    await page.getByRole('button', { name: /continue/i }).first().click();
  }

  static async chooseYesNoForNameFragment(page: Page, nameFragment: string, value: string) {
    const yesNo = (value || '').toLowerCase() === c.YES.toLowerCase() ? c.YES.toLowerCase() : c.NO.toLowerCase();
    const radio = page.locator(`input[type="radio"][name*="${nameFragment}"][value="${yesNo}"]`).first();
    if (await radio.isVisible().catch(() => false)) {
      const alreadyChecked = await radio.isChecked().catch(() => false);
      if (!alreadyChecked) {
        await radio.click({ force: true });
      }
      return;
    }

    if (yesNo === c.YES.toLowerCase()) {
      await page.getByRole('radio', { name: /^yes$/i }).first().check();
      return;
    }

    await page.getByRole('radio', { name: /^no$/i }).first().check();
  }

  async selectCheckboxOptionWithText(optionText: string) {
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
}