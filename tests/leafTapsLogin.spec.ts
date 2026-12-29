import { test, expect } from "@playwright/test";
import { BasePage } from "../pages/BasePage";
import { LoginPage } from "../pages/leaftapsLogin";
import dotenv from "dotenv";
import credentials from "../test-data/loginValidation.json";

//In CI it will pick the env variables from github secrets and in local it will pick from .env file
const environmentName = process.env.environmentName || "qa";
if (!process.env.CI) {
  dotenv.config({
    path: `test-data/${environmentName}.env`,
  });
}
console.log(process.env.LEAFTAPSUSERNAME as string);
test.describe("Validating login with valid and invalid creds", () => {
  test(`Login with valid Credentials`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigateTo(process.env.BASEURL as string);
    await login.logIn(
      process.env.LEAFTAPSUSERNAME as string,
      process.env.LEAFTAPSPASSWORD as string,
    );
    await expect(page.getByRole("link", { name: "CRM/SFA" })).toBeVisible();
  });

  for (const creds of credentials.negativeScenarios) {
    test(`Login with ${creds.username}`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.navigateTo(process.env.BASEURL as string);
      await login.logIn(creds.username, creds.password);
      const actualErrosMsg = await login.getErrorMesg();
      //for my Reference
      console.log(`Actual Error message: ${actualErrosMsg}`);
      console.log(`Expected Error message: ${creds.expectedError}`);
      //Verifying the actual error message with expected error message
      expect(actualErrosMsg).toBe(creds.expectedError);
    });
  }
});
