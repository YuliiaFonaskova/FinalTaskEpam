class LoginPage {
  get userNameInput() {
    return $("#user-name");
  }

  get passwordInput() {
    return $("#password");
  }

  get loginButton() {
    return $("#login-button");
  }

  get errorMessage() {
    return $('[data-test="error"]');
  }

  async openUrl() {
    await browser.url("https://www.saucedemo.com/");
    await this.userNameInput.waitForDisplayed();
  }

  async login(username, password) {
    await this.userNameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.loginButton.waitForClickable();
    await this.loginButton.click();
  }

  async loginAsStandardUser() {
    await this.openUrl();
    await this.login("standard_user", "secret_sauce");
  }
}

module.exports = new LoginPage();
