/**
 * Products Page Object
 * Page object for SauceDemo products/inventory page
 */

const BasePage = require('./BasePage');

class ProductsPage {
    // Selectors
    get pageTitle() { return $('.title'); }
    get inventoryList() { return $('.inventory_list'); }
    get inventoryItems() { return $$('.inventory_item'); }
    get shoppingCartBadge() { return $('.shopping_cart_badge'); }
    get shoppingCartLink() { return $('.shopping_cart_link'); }
    get menuButton() { return $('#react-burger-menu-btn'); }
    get logoutLink() { return $('#logout_sidebar_link'); }
    get sortDropdown() { return $('[data-test="product_sort_container"]'); }

    /**
     * Get page title text
     * @returns {Promise<string>} Page title
     */
    async getTitle() {
        return await BasePage.getText(this.pageTitle);
    }

    /**
     * Check if on products page
     * @returns {Promise<boolean>} True if on products page
     */
    async isOnProductsPage() {
        return await BasePage.isDisplayed(this.inventoryList);
    }

    /**
     * Get number of products displayed
     * @returns {Promise<number>} Number of products
     */
    async getProductCount() {
        const items = await this.inventoryItems;
        return items.length;
    }

    /**
     * Get product by index
     * @param {number} index - Product index (0-based)
     * @returns {Promise<object>} Product element
     */
    async getProductByIndex(index) {
        const items = await this.inventoryItems;
        return items[index];
    }

    /**
     * Get product name by index
     * @param {number} index - Product index (0-based)
     * @returns {Promise<string>} Product name
     */
    async getProductName(index) {
        const product = await this.getProductByIndex(index);
        const nameElement = await product.$('.inventory_item_name');
        return await BasePage.getText(nameElement);
    }

    /**
     * Get product price by index
     * @param {number} index - Product index (0-based)
     * @returns {Promise<string>} Product price
     */
    async getProductPrice(index) {
        const product = await this.getProductByIndex(index);
        const priceElement = await product.$('.inventory_item_price');
        return await BasePage.getText(priceElement);
    }

    /**
     * Click on product by index
     * @param {number} index - Product index (0-based)
     */
    async clickProduct(index) {
        const product = await this.getProductByIndex(index);
        const nameElement = await product.$('.inventory_item_name');
        await BasePage.click(nameElement);
    }

    /**
     * Add product to cart by index
     * @param {number} index - Product index (0-based)
     */
    async addProductToCart(index) {
        const product = await this.getProductByIndex(index);
        const addButton = await product.$('button[id^="add-to-cart"]');
        await BasePage.click(addButton);
    }

    /**
     * Remove product from cart by index
     * @param {number} index - Product index (0-based)
     */
    async removeProductFromCart(index) {
        const product = await this.getProductByIndex(index);
        const removeButton = await product.$('button[id^="remove"]');
        await BasePage.click(removeButton);
    }

    /**
     * Get cart badge count
     * @returns {Promise<string>} Cart count
     */
    async getCartCount() {
        if (await BasePage.isDisplayed(this.shoppingCartBadge)) {
            return await BasePage.getText(this.shoppingCartBadge);
        }
        return '0';
    }

    /**
     * Click shopping cart
     */
    async clickShoppingCart() {
        await BasePage.click(this.shoppingCartLink);
    }

    /**
     * Sort products
     * @param {string} sortOption - Sort option value
     */
    async sortBy(sortOption) {
        await BasePage.click(this.sortDropdown);
        await this.sortDropdown.selectByAttribute('value', sortOption);
    }

    /**
     * Open menu
     */
    async openMenu() {
        await BasePage.click(this.menuButton);
    }

    /**
     * Logout
     */
    async logout() {
        await this.openMenu();
        await BasePage.pause(500); // Wait for menu animation
        await BasePage.click(this.logoutLink);
    }
}

module.exports = new ProductsPage();
