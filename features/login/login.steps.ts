import { createBdd } from "playwright-bdd";
import { test } from "../../src/fixtures/bddFixtures";

const { Given, When, Then } = createBdd(test);

Given("I am on the OrangeHRM login page", async ({ loginActions }) => {
  await loginActions.openLoginPage();
});

Given("I have no active session", async ({ context }) => {
  await context.clearCookies();
});

When(
  "I log in with username {string} and password {string}",
  async ({ loginActions }, username: string, password: string) => {
    await loginActions.logIn(username, password);
  },
);

When(
  "I submit the login form without credentials",
  async ({ loginActions }) => {
    await loginActions.clearCredentials();
    await loginActions.submitLoginForm();
  },
);

When(
  "I submit the login form with only username filled",
  async ({ loginActions }) => {
    await loginActions.fillUsernameOnly("Admin");
    await loginActions.submitLoginForm();
  },
);

When(
  "I submit the login form with only password filled",
  async ({ loginActions }) => {
    await loginActions.fillPasswordOnly("admin123");
    await loginActions.submitLoginForm();
  },
);

When("I open the dashboard URL directly", async ({ loginActions }) => {
  await loginActions.openDashboardWithoutSession();
});

Then("I should be on the dashboard", async ({ loginQuestions }) => {
  await loginQuestions.expectOnDashboard();
});

Then("I should be on the login page", async ({ loginQuestions }) => {
  await loginQuestions.expectOnLoginPage();
});

Then("I should still be on the login page", async ({ loginQuestions }) => {
  await loginQuestions.expectOnLoginPage();
});

Then(
  "I should see the login error {string}",
  async ({ loginQuestions }, message: string) => {
    await loginQuestions.expectLoginError(message);
  },
);

Then("the password field should be masked", async ({ loginQuestions }) => {
  await loginQuestions.expectPasswordMasked();
});
