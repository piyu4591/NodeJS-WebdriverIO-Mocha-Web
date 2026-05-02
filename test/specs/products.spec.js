/**
 * Products Test Suite
 * Test cases for products/inventory functionality
 */

const { expect } = require('chai');
const LoginPage = require('../pageobjects/LoginPage');
const ProductsPage = require('../pageobjects/ProductsPage');
const CartPage = require('../pageobjects/CartPage');
const testData = require('../data/testData');

describe('Products Functionality', () => {

    // Login before each test
    beforeEach(async () => {
        await LoginPage.open();
        const user = testData.validUsers.standard;
        await LoginPage.login(user.username, user.password);
    });

    describe('Product Display Tests', () => {

        it('should display products page after login', async () => {
            const isOnProductsPage = await ProductsPage.isOnProductsPage();
            expect(isOnProductsPage).to.be.true;
            
            const title = await ProductsPage.getTitle();
            expect(title).to.equal('Products');
        });

        it('should display all 6 products', async () => {
            const productCount = await ProductsPage.getProductCount();
            expect(productCount).to.equal(6);
        });

        it('should display product names and prices', async () => {
            // Check first product
            const productName = await ProductsPage.getProductName(0);
            expect(productName).to.not.be.empty;
            
            const productPrice = await ProductsPage.getProductPrice(0);
            expect(productPrice).to.match(/\$\d+\.\d{2}/);
        });

    });

    describe('Product Interaction Tests', () => {

        it('should add product to cart', async () => {
            // Get initial cart count
            let cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('0');
            
            // Add first product
            await ProductsPage.addProductToCart(0);
            
            // Verify cart count increased
            cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('1');
        });

        it('should add multiple products to cart', async () => {
            // Add 3 products
            await ProductsPage.addProductToCart(0);
            await ProductsPage.addProductToCart(1);
            await ProductsPage.addProductToCart(2);
            
            // Verify cart count
            const cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('3');
        });

        it('should remove product from cart', async () => {
            // Add product
            await ProductsPage.addProductToCart(0);
            let cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('1');
            
            // Remove product
            await ProductsPage.removeProductFromCart(0);
            cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('0');
        });

        it('should navigate to product details page', async () => {
            // Get product name
            const productName = await ProductsPage.getProductName(0);
            
            // Click product
            await ProductsPage.clickProduct(0);
            
            // Verify on details page
            const url = await browser.getUrl();
            expect(url).to.include('inventory-item');
        });

    });

    describe('Product Sorting Tests', () => {

        it('should sort products by name (A to Z)', async () => {
            await ProductsPage.sortBy(testData.sortOptions.nameAsc);
            
            // Get first and last product names
            const firstName = await ProductsPage.getProductName(0);
            const lastName = await ProductsPage.getProductName(5);
            
            // Verify alphabetical order
            expect(firstName.localeCompare(lastName)).to.be.lessThan(0);
        });

        it('should sort products by name (Z to A)', async () => {
            await ProductsPage.sortBy(testData.sortOptions.nameDesc);
            
            // Get first and last product names
            const firstName = await ProductsPage.getProductName(0);
            const lastName = await ProductsPage.getProductName(5);
            
            // Verify reverse alphabetical order
            expect(firstName.localeCompare(lastName)).to.be.greaterThan(0);
        });

        it('should sort products by price (low to high)', async () => {
            await ProductsPage.sortBy(testData.sortOptions.priceLowHigh);
            
            // Get prices
            const firstPrice = await ProductsPage.getProductPrice(0);
            const lastPrice = await ProductsPage.getProductPrice(5);
            
            // Extract numeric values
            const firstValue = parseFloat(firstPrice.replace('$', ''));
            const lastValue = parseFloat(lastPrice.replace('$', ''));
            
            // Verify price order
            expect(firstValue).to.be.at.most(lastValue);
        });

        it('should sort products by price (high to low)', async () => {
            await ProductsPage.sortBy(testData.sortOptions.priceHighLow);
            
            // Get prices
            const firstPrice = await ProductsPage.getProductPrice(0);
            const lastPrice = await ProductsPage.getProductPrice(5);
            
            // Extract numeric values
            const firstValue = parseFloat(firstPrice.replace('$', ''));
            const lastValue = parseFloat(lastPrice.replace('$', ''));
            
            // Verify price order
            expect(firstValue).to.be.at.least(lastValue);
        });

    });

    describe('Shopping Cart Navigation', () => {

        it('should navigate to cart page', async () => {
            await ProductsPage.clickShoppingCart();
            
            // Verify on cart page
            const isOnCartPage = await CartPage.isOnCartPage();
            expect(isOnCartPage).to.be.true;
        });

        it('should navigate to cart with added items', async () => {
            // Add product
            const productName = await ProductsPage.getProductName(0);
            await ProductsPage.addProductToCart(0);
            
            // Navigate to cart
            await ProductsPage.clickShoppingCart();
            
            // Verify item in cart
            const cartItemCount = await CartPage.getCartItemCount();
            expect(cartItemCount).to.equal(1);
            
            const itemName = await CartPage.getItemName(0);
            expect(itemName).to.equal(productName);
        });

    });

    describe('Logout Test', () => {

        it('should logout successfully', async () => {
            await ProductsPage.logout();
            
            // Verify redirected to login page
            const isOnLoginPage = await LoginPage.isOnLoginPage();
            expect(isOnLoginPage).to.be.true;
        });

    });

});
