const LoginPage = require("../../pages/loginpage");

describe("Login tests", () => {
  beforeEach(async () => {
    await LoginPage.openUrl();
  });

  it("Should login with valid values", async () => {
    console.log("[TEST] Attempt login with valid credentials");
    // WHEN user enters valid username and password
    await LoginPage.loginAsStandardUser();

    // THEN user should be redirected to inventory page
    const url = await browser.getUrl();
    expect(url).toContain("inventory");
  });

  it("Should show error for invalid password", async () => {
    // WHEN user enters incorrect password
    console.log("[TEST] Attempt login with invalid password");
    await LoginPage.login("standard_user", "wrong_password");

    // THEN error message should be displayed
    await LoginPage.errorMessage.waitForDisplayed();

    const errorTextIncorrect = await LoginPage.errorMessage.getText();
    expect(errorTextIncorrect).toContain("Username and password do not match");
  });

  it("Should show error for empty fields", async () => {
    console.log("[TEST] Attempt login with empty fields");
    // WHEN user submits empty login form
    await LoginPage.login("", "");

    // THEN validation error should be displayed
    await LoginPage.errorMessage.waitForDisplayed();

    const errorTextEmpty = await LoginPage.errorMessage.getText();
    expect(errorTextEmpty).toContain("Username is required");
  });
});
