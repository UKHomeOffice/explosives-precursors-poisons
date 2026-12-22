import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class eppPoisonsPage extends basePage {
  private readonly poisonSelect;

  constructor(page: Page) {
    super(page);
    this.poisonSelect = this.page.locator('#poison-field').first();
  }
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? "Error: Poisons"
      : "Poisons";
  }

  private async choose(label: string) {
    if (await this.poisonSelect.isVisible().catch(() => false)) {
      await this.poisonSelect.selectOption({ label });
    } else {
      await this.poisonSelect.selectOption({ label }, { force: true });
    }
    await this.clickContinueButton();
  }

  async completePoisonsPage(poison: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());
    const map: Record<string, () => Promise<void>> = {
      '2,4- Dinitrophenol and derivatives including sodium dinitrophenolate': async () => await this.choose('2,4- Dinitrophenol and derivatives including sodium dinitrophenolate'),
      '2,4-dinitrophenol and its compounds including dinitrophenolate': async () => await this.choose('2,4- Dinitrophenol and derivatives including sodium dinitrophenolate'),
      'Aluminium phosphide': async () => await this.choose('Aluminium phosphide'),
      'Aluminium sulfide': async () => await this.choose('Aluminium sulfide'),
      'Arsenic and its compounds': async () => await this.choose('Arsenic and its compounds'),
      'Barium salts': async () => await this.choose('Barium salts'),
      'Bromomethane': async () => await this.choose('Bromomethane'),
      'Calcium sulfide': async () => await this.choose('Calcium sulfide'),
      'Calcium phosphide': async () => await this.choose('Calcium phosphide'),
      'Chloropicrin': async () => await this.choose('Chloropicrin'),
      'Fluoroacetic acid and its salts; fluoracetamide': async () => await this.choose('Fluoroacetic acid and its salts; fluoracetamide'),
      'Hydrogen cyanide and metal cyanides': async () => await this.choose('Hydrogen cyanide and metal cyanides'),
      'Lead acetates; compound of lead with acids from fixed oils': async () => await this.choose('Lead acetates; compound of lead with acids from fixed oils'),
      'Magnesium phosphide': async () => await this.choose('Magnesium phosphide'),
      'Magnesium sulfide': async () => await this.choose('Magnesium sulfide'),
      'Mercury and its compounds': async () => await this.choose('Mercury and its compounds'),
      'Oxalic acid above 10% (weight by weight)': async () => await this.choose('Oxalic acid above 10% (weight by weight)'),
      'Phenols above 60% w/w and their compounds': async () => await this.choose('Phenols above 60% w/w and their compounds'),
      'Phosphorus yellow': async () => await this.choose('Phosphorus yellow'),
      'Sodium sulfide': async () => await this.choose('Sodium sulfide'),
      'Strychnine, its salts and quaternary compounds': async () => await this.choose('Strychnine, its salts and quaternary compounds'),
      'Thallium and its salts': async () => await this.choose('Thallium and its salts'),
      'Zinc phosphide': async () => await this.choose('Zinc phosphide'),
    };

    if (!map[poison]) {
      throw new Error(`Unsupported poison: ${poison}`);
    }

    await map[poison]();
  }
}




