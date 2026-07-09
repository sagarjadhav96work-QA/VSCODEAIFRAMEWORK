import { Locator, Page } from '@playwright/test';
import { ENV } from '../config/environment';

// Common, app-agnostic behaviour shared by every page object.
// Keeps Playwright API calls out of individual page classes and test files (single source of truth for interactions).
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(route: string): Promise<void> {
    await this.page.goto(`${ENV.BASE_URL}${route}`);
  }

  protected async fillField(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  protected async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  protected async selectDropdownOption(locator: Locator, label: string): Promise<void> {
    await locator.selectOption({ label });
  }

  protected async setCheckbox(locator: Locator, shouldBeChecked: boolean): Promise<void> {
    if ((await locator.isChecked()) !== shouldBeChecked) {
      await locator.setChecked(shouldBeChecked);
    }
  }
}
