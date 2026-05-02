/**
 * Login Test Suite
 * Test cases for login functionality
 */

const { expect } = require('chai');
const LoginPage = require('../pageobjects/LoginPage');
const ProductsPage = require('../pageobjects/ProductsPage');
const testData = require('../data/testData');

describe('Login Functionality', () => {

    beforeEach(async () => {
        await LoginPage.open();
    });

    describe('Positive Login Tests', () => {

        it('should login successfully with valid standard user credentials', async () => {
            const user = testData.validUsers.standard;
            
            await LoginPage.login(user.username, user.password);
            
            // Verify redirected to products page
            const isOnProductsPage = await ProductsPage.isOnProductsPage();
            expect(isOnProductsPage).to.be.true;
            
            // Verify page title
            const title = await ProductsPage.getTitle();
            expect(title).to.equal('Products');
        });

        it('should login successfully with performance glitch user', async () => {
            const user = testData.validUsers.performanceGlitchUser;
            
            await LoginPage.login(user.username, user.password);
            
            // Verify redirected to products page (may take longer)
            const isOnProductsPage = await ProductsPage.isOnProductsPage();
            expect(isOnProductsPage).to.be.true;
        });

    });

    describe('Negative Login Tests', () => {

        it('should show error message for invalid username', async () => {
            const user = testData.invalidUsers.invalidUsername;
            
            await LoginPage.login(user.username, user.password);
            
            // Verify error message displayed
            const isErrorDisplayed = await LoginPage.isErrorDisplayed();
            expect(isErrorDisplayed).to.be.true;
            
            // Verify error message text
            const errorText = await LoginPage.getErrorMessage();
            expect(errorText).to.include(testData.errorMessages.invalidCredentials);
        });

        it('should show error message for invalid password', async () => {
            const user = testData.invalidUsers.invalidPassword;
            
            await LoginPage.login(user.username, user.password);
            
            // Verify error message displayed
            const isErrorDisplayed = await LoginPage.isErrorDisplayed();
            expect(isErrorDisplayed).to.be.true;
            
            // Verify error message text
            const errorText = await LoginPage.getErrorMessage();
            expect(errorText).to.include(testData.errorMessages.invalidCredentials);
        });

        it('should show error message for locked out user', async () => {
            const user = testData.invalidUsers.lockedOut;
            
            await LoginPage.login(user.username, user.password);
            
            // Verify error message displayed
            const isErrorDisplayed = await LoginPage.isErrorDisplayed();
            expect(isErrorDisplayed).to.be.true;
            
            // Verify locked out error message
            const errorText = await LoginPage.getErrorMessage();
            expect(errorText).to.include(testData.errorMessages.lockedOut);
        });

        it('should show error when username is empty', async () => {
            await LoginPage.enterPassword(testData.validUsers.standard.password);
            await LoginPage.clickLogin();
            
            // Verify error message
            const isErrorDisplayed = await LoginPage.isErrorDisplayed();
            expect(isErrorDisplayed).to.be.true;
            
            const errorText = await LoginPage.getErrorMessage();
            expect(errorText).to.include(testData.errorMessages.usernameRequired);
        });

        it('should show error when password is empty', async () => {
            await LoginPage.enterUsername(testData.validUsers.standard.username);
            await LoginPage.clickLogin();
            
            // Verify error message
            const isErrorDisplayed = await LoginPage.isErrorDisplayed();
            expect(isErrorDisplayed).to.be.true;
            
            const errorText = await LoginPage.getErrorMessage();
            expect(errorText).to.include(testData.errorMessages.passwordRequired);
        });

    });

    describe('Login UI Tests', () => {

        it('should display all login elements', async () => {
            // Verify username input displayed
            const isUsernameDisplayed = await LoginPage.usernameInput.isDisplayed();
            expect(isUsernameDisplayed).to.be.true;
            
            // Verify password input displayed
            const isPasswordDisplayed = await LoginPage.passwordInput.isDisplayed();
            expect(isPasswordDisplayed).to.be.true;
            
            // Verify login button displayed
            const isLoginButtonDisplayed = await LoginPage.loginButton.isDisplayed();
            expect(isLoginButtonDisplayed).to.be.true;
        });

        it('should close error message when X button clicked', async () => {
            const user = testData.invalidUsers.invalidUsername;
            
            await LoginPage.login(user.username, user.password);
            
            // Verify error displayed
            let isErrorDisplayed = await LoginPage.isErrorDisplayed();
            expect(isErrorDisplayed).to.be.true;
            
            // Close error
            await LoginPage.closeErrorMessage();
            
            // Verify error no longer displayed
            await browser.pause(500); // Wait for animation
            isErrorDisplayed = await LoginPage.isErrorDisplayed();
            expect(isErrorDisplayed).to.be.false;
        });

    });

});
