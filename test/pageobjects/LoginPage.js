/**
 * Login Page Object
 * Page object for SauceDemo login functionality
 */

const BasePage = require('./BasePage');

class LoginPage {
    // Selectors
    get usernameInput() { return $('#user-name'); }
    get passwordInput() { return $('#password'); }
    get loginButton() { return $('#login-button'); }
    get errorMessage() { return $('[data-test="error"]'); }
    get errorButton() { return $('.error-button'); }

    /**
     * Open login page
     */
    async open() {
        await BasePage.open('/');
    }

    /**
     * Enter username
     * @param {string} username - Username to enter
     */
    async enterUsername(username) {
        await BasePage.setValue(this.usernameInput, username);
    }

    /**
     * Enter password
     * @param {string} password - Password to enter
     */
    async enterPassword(password) {
        await BasePage.setValue(this.passwordInput, password);
    }

    /**
     * Click login button
     */
    async clickLogin() {
        await BasePage.click(this.loginButton);
    }

    /**
     * Perform login
     * @param {string} username - Username
     * @param {string} password - Password
     */
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    /**
     * Get error message text
     * @returns {Promise<string>} Error message
     */
    async getErrorMessage() {
        await BasePage.waitForDisplayed(this.errorMessage);
        return await BasePage.getText(this.errorMessage);
    }

    /**
     * Check if error message is displayed
     * @returns {Promise<boolean>} True if error displayed
     */
    async isErrorDisplayed() {
        return await BasePage.isDisplayed(this.errorMessage);
    }

    /**
     * Close error message
     */
    async closeErrorMessage() {
        if (await this.isErrorDisplayed()) {
            await BasePage.click(this.errorButton);
        }
    }

    /**
     * Check if on login page
     * @returns {Promise<boolean>} True if on login page
     */
    async isOnLoginPage() {
        return await BasePage.isDisplayed(this.loginButton);
    }
}

module.exports = new LoginPage();
