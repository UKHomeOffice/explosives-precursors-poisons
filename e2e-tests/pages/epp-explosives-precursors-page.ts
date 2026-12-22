import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppExplosivesPrecursorsPage extends basePage {
  private readonly precursorSelect;

  constructor(page: Page) {
    super(page);
    this.precursorSelect = this.page.locator('#precursor-field').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Explosives precursors"
      : "Explosives precursors";
  }

  private async choose(label: string) {
    await this.precursorSelect.selectOption({ label });
    await this.clickContinueButton();
  }

  async completeExplosivesPrecursorsPage(precursor: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    const map: Record<string, () => Promise<void>> = {
      'Ammonium nitrate at or above 16% nitrogen': async () =>  await this.choose('Ammonium nitrate at or above 16% nitrogen'),
      'Hexamine': async () => await this.choose('Hexamine'),
      'Hydrochloric acid above 10% (weight by weight)': async () => await this.choose('Hydrochloric acid above 10% (weight by weight)'),
      'Hydrogen peroxide above 12% (weight by weight)': async () => await this.choose('Hydrogen peroxide above 12% (weight by weight)'),
      'Nitric acid above 3% (weight by weight)': async () => await this.choose('Nitric acid above 3% (weight by weight)'),
      'Nitromethane above 30% (weight by weight)': async () => await this.choose('Nitromethane above 30% (weight by weight)'),
      'Phosphoric acid above 30% (weight by weight)': async () => await this.choose('Phosphoric acid above 30% (weight by weight)'),
      'Potassium chlorate above 40% (weight by weight)': async () => await this.choose('Potassium chlorate above 40% (weight by weight)'),
      'Potassium perchlorate above 40% (weight by weight)': async () => await this.choose('Potassium perchlorate above 40% (weight by weight)'),
      'Sodium chlorate above 40% (weight by weight)': async () => await this.choose('Sodium chlorate above 40% (weight by weight)'),
      'Sodium perchlorate above 40% (weight by weight)': async () => await this.choose('Sodium perchlorate above 40% (weight by weight)'),
      'Sulfuric acid above 15% (weight by weight)': async () => await this.choose('Sulfuric acid above 15% (weight by weight)'),
    };

    if (!map[precursor]) {
      throw new Error(`Unsupported explosive precursor: ${precursor}`);
    }

    await map[precursor]();
  }
}




