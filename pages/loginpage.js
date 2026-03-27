class LoginPage {

    get userNameInput () {
        return $('#user-name');
    }

    get passwordInput () {
        return $('#password');
    }

    get btn () {
        return $('#login-button');
    }

    get errorMessage() {
        return $('[data-test="error"]');
    }

    getItemByName(name) {
    return $(`//div[text()="${name}"]`);
}

    async openUrl() {
        await browser.url('https://www.saucedemo.com/');
    }

    async login(username, password) {
        await this.userNameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.btn.waitForClickable();
        await this.btn.click();
    }

    
}

module.exports = new LoginPage();