import { test as base } from "playwright-bdd";
import { LoginActions } from "../actions/login/LoginActions";
import { LoginQuestions } from "../questions/login/LoginQuestions";

type LoginFixtures = {
  loginActions: LoginActions;
  loginQuestions: LoginQuestions;
};

export const test = base.extend<LoginFixtures>({
  loginActions: async ({ page }, use) => {
    await use(new LoginActions(page));
  },
  loginQuestions: async ({ page }, use) => {
    await use(new LoginQuestions(page));
  },
});

export { expect } from "@playwright/test";
