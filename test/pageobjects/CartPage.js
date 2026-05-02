/**
 * Cart Page Object
 * Page object for SauceDemo shopping cart page
 */

const BasePage = require('./BasePage');

class CartPage {
    // Selectors
    get pageTitle() { return $('.title'); }
    get cartItems() { return $$('.cart_item'); }
    get continueShoppingButton() { return $('#continue-shopping'); }
    get checkoutButton() { return $('#checkout'); }
    get removeButtons() { return $$('button[id^="remove"]'); }

    /**
     * Get page title
     * @returns {Promise<string>} Page title
     */
    async getTitle() {
        return await BasePage.getText(this.pageTitle);
    }

    /**
     * Check if on cart page
     * @returns {Promise<boolean>} True if on cart page
     */
    async isOnCartPage() {
        const title = await this.getTitle();
        return title === 'Your Cart';
    }

    /**
     * Get number of items in cart
     * @returns {Promise<number>} Number of cart items
     */
    async getCartItemCount() {
        const items = await this.cartItems;
        return items.length;
    }

    /**
     * Get cart item by index
     * @param {number} index - Item index (0-based)
     * @returns {Promise<object>} Cart item element
     */
    async getCartItem(index) {
        const items = await this.cartItems;
        return items[index];
    }

    /**
     * Get item name by index
     * @param {number} index - Item index (0-based)
     * @returns {Promise<string>} Item name
     */
    async getItemName(index) {
        const item = await this.getCartItem(index);
        const nameElement = await item.$('.inventory_item_name');
        return await BasePage.getText(nameElement);
    }

    /**
     * Get item price by index
     * @param {number} index - Item index (0-based)
     * @returns {Promise<string>} Item price
     */
    async getItemPrice(index) {
        const item = await this.getCartItem(index);
        const priceElement = await item.$('.inventory_item_price');
        return await BasePage.getText(priceElement);
    }

    /**
     * Remove item from cart by index
     * @param {number} index - Item index (0-based)
     */
    async removeItem(index) {
        const buttons = await this.removeButtons;
        await BasePage.click(buttons[index]);
    }

    /**
     * Continue shopping
     */
    async continueShopping() {
        await BasePage.click(this.continueShoppingButton);
    }

    /**
     * Proceed to checkout
     */
    async checkout() {
        await BasePage.click(this.checkoutButton);
    }

    /**
     * Check if cart is empty
     * @returns {Promise<boolean>} True if cart is empty
     */
    async isCartEmpty() {
        const count = await this.getCartItemCount();
        return count === 0;
    }
}

module.exports = new CartPage();
