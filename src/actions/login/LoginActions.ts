import type { Page } from "@playwright/test";
import { LoginPage } from "../../pages/login/LoginPage";

const DASHBOARD_PATH = "/web/index.php/dashboard/index";
const LOGIN_PATH = "/web/index.php/auth/login";

export class LoginActions {
  private readonly loginPage: LoginPage;

  constructor(private readonly page: Page) {
    this.loginPage = new LoginPage(page);
  }

  async openLoginPage(): Promise<void> {
    await this.page.goto(LOGIN_PATH);
  }

  async openDashboardWithoutSession(): Promise<void> {
    await this.page.goto(DASHBOARD_PATH);
  }

  async logIn(username: string, password: string): Promise<void> {
    await this.loginPage.usernameInput().fill(username);
    await this.loginPage.passwordInput().fill(password);
    await this.loginPage.loginButton().click();
  }

  async clearCredentials(): Promise<void> {
    await this.loginPage.usernameInput().clear();
    await this.loginPage.passwordInput().clear();
  }

  async submitLoginForm(): Promise<void> {
    await this.loginPage.loginButton().click();
  }

  async fillUsernameOnly(username: string): Promise<void> {
    await this.clearCredentials();
    await this.loginPage.usernameInput().fill(username);
  }

  async fillPasswordOnly(password: string): Promise<void> {
    await this.clearCredentials();
    await this.loginPage.passwordInput().fill(password);
  }
}
