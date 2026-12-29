import { Page, Locator, expect } from "@playwright/test";

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to URL
  async navigateTo(url: string) {
    if (!url) {
      throw new Error(
        "BASEURL is undefined. Check your environment configuration.",
      );
    }
    await this.page.goto(url);
  }

  // Get Page Title
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  // Verify Expected Title
  async verifyTitle(expectedTitle: string) {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  // Verify Element Visibility
  async toBeVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }

  // Verify Element Enabled
  async toBeEnabled(locator: Locator) {
    await expect(locator).toBeEnabled();
  }

  // Fill Textbox
  async fill(locator: Locator, value: string) {
    await locator.fill(value);
  }

  // Click Element
  async click(locator: Locator) {
    await locator.click();
  }

  //Get ButtonName
  getButtonName(buttonName: string): Locator {
    return this.page.getByRole("button", { name: buttonName });
  }

  async getText(locator: Locator): Promise<string> {
    await this.toBeVisible(locator);
    return (await locator.innerText()).trim();
  }
}
