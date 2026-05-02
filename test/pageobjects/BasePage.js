/**
 * Base Page Object
 * Contains common methods used across all pages
 */

class BasePage {
    /**
     * Open a URL
     * @param {string} path - URL path
     */
    async open(path) {
        await browser.url(path);
    }

    /**
     * Get page title
     * @returns {Promise<string>} Page title
     */
    async getPageTitle() {
        return await browser.getTitle();
    }

    /**
     * Wait for element to be displayed
     * @param {object} element - WebdriverIO element
     * @param {number} timeout - Timeout in milliseconds
     */
    async waitForDisplayed(element, timeout = 10000) {
        await element.waitForDisplayed({ timeout });
    }

    /**
     * Wait for element to be clickable
     * @param {object} element - WebdriverIO element
     * @param {number} timeout - Timeout in milliseconds
     */
    async waitForClickable(element, timeout = 10000) {
        await element.waitForClickable({ timeout });
    }

    /**
     * Click an element
     * @param {object} element - WebdriverIO element
     */
    async click(element) {
        await this.waitForClickable(element);
        await element.click();
    }

    /**
     * Set value in an input field
     * @param {object} element - WebdriverIO element
     * @param {string} value - Value to set
     */
    async setValue(element, value) {
        await this.waitForDisplayed(element);
        await element.clearValue();
        await element.setValue(value);
    }

    /**
     * Get text from an element
     * @param {object} element - WebdriverIO element
     * @returns {Promise<string>} Element text
     */
    async getText(element) {
        await this.waitForDisplayed(element);
        return await element.getText();
    }

    /**
     * Check if element is displayed
     * @param {object} element - WebdriverIO element
     * @returns {Promise<boolean>} True if displayed
     */
    async isDisplayed(element) {
        try {
            return await element.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Scroll to element
     * @param {object} element - WebdriverIO element
     */
    async scrollToElement(element) {
        await element.scrollIntoView();
    }

    /**
     * Take screenshot
     * @param {string} filename - Screenshot filename
     */
    async takeScreenshot(filename) {
        await browser.saveScreenshot(`./screenshots/${filename}.png`);
    }

    /**
     * Pause execution
     * @param {number} ms - Milliseconds to pause
     */
    async pause(ms) {
        await browser.pause(ms);
    }

    /**
     * Refresh page
     */
    async refresh() {
        await browser.refresh();
    }

    /**
     * Navigate back
     */
    async goBack() {
        await browser.back();
    }

    /**
     * Navigate forward
     */
    async goForward() {
        await browser.forward();
    }

    /**
     * Get current URL
     * @returns {Promise<string>} Current URL
     */
    async getCurrentUrl() {
        return await browser.getUrl();
    }

    /**
     * Switch to frame
     * @param {object} frameElement - Frame element
     */
    async switchToFrame(frameElement) {
        await browser.switchToFrame(frameElement);
    }

    /**
     * Switch to parent frame
     */
    async switchToParentFrame() {
        await browser.switchToParentFrame();
    }

    /**
     * Accept alert
     */
    async acceptAlert() {
        await browser.acceptAlert();
    }

    /**
     * Dismiss alert
     */
    async dismissAlert() {
        await browser.dismissAlert();
    }

    /**
     * Get alert text
     * @returns {Promise<string>} Alert text
     */
    async getAlertText() {
        return await browser.getAlertText();
    }
}

module.exports = new BasePage();
