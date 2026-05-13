import { expect, type Page } from "@playwright/test";
import { LoginPage } from "../../pages/login/LoginPage";

const LOGIN_URL_FRAGMENT = "/auth/login";
const DASHBOARD_URL_FRAGMENT = "/dashboard";

export class LoginQuestions {
  private readonly loginPage: LoginPage;

  constructor(private readonly page: Page) {
    this.loginPage = new LoginPage(page);
  }

  async expectOnDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(DASHBOARD_URL_FRAGMENT));
    await expect(
      this.page.getByRole("heading", { name: "Dashboard" }),
    ).toBeVisible();
  }

  async expectOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(LOGIN_URL_FRAGMENT));
    await expect(this.loginPage.loginHeading()).toBeVisible();
  }

  async expectLoginError(message: string): Promise<void> {
    await expect(this.page.getByText(message, { exact: true })).toBeVisible();
  }

  async expectPasswordMasked(): Promise<void> {
    await expect(this.loginPage.passwordInput()).toHaveAttribute(
      "type",
      "password",
    );
  }
}
