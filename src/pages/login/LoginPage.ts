import type { Locator, Page } from "@playwright/test";

/**
 * Selectores de la pantalla de login (solo locators, sin lógica de negocio).
 * Prioridad: getByRole (ADR-003).
 */
export class LoginPage {
  constructor(private readonly page: Page) {}

  usernameInput(): Locator {
    return this.page.getByRole("textbox", { name: "Username" });
  }

  /**
   * El campo contraseña del demo expone nombre accesible "Password" como textbox
   * (no hay <label> asociado que active getByLabel de forma fiable).
   */
  passwordInput(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }

  loginButton(): Locator {
    return this.page.getByRole("button", { name: "Login" });
  }

  loginHeading(): Locator {
    return this.page.getByRole("heading", { name: "Login", exact: true });
  }
}
