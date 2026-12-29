import { Page,expect,Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  private loginTitle: Locator;
  private username: Locator;
  private password: Locator;
  private loginButton: Locator;
  private errorMesg: Locator;

  constructor(page: Page) {
    super(page);
    this.loginTitle = this.page.getByRole("heading", { name: "Leaftaps Login" });
    this.username = this.page.getByRole("textbox", { name: "Username" });
    this.password = this.page.getByRole("textbox", { name: "Password" });
    this.loginButton = this.getButtonName("Login");
    this.errorMesg = this.page.locator('#errorDiv p').last();
    
  }

  async logIn(username: string, password: string): Promise<void> {
    await expect(this.loginTitle).toBeVisible();
    await this.fill(this.username, username);
    await this.fill(this.password, password);
    await this.click(this.loginButton);
  }

  async getErrorMesg(): Promise<string>{
    return await this.getText(this.errorMesg);
  }
}