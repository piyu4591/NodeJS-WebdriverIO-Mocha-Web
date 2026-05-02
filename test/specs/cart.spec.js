/**
 * Cart Test Suite
 * Test cases for shopping cart functionality
 */

const { expect } = require('chai');
const LoginPage = require('../pageobjects/LoginPage');
const ProductsPage = require('../pageobjects/ProductsPage');
const CartPage = require('../pageobjects/CartPage');
const testData = require('../data/testData');

describe('Shopping Cart Functionality', () => {

    // Login before each test
    beforeEach(async () => {
        await LoginPage.open();
        const user = testData.validUsers.standard;
        await LoginPage.login(user.username, user.password);
    });

    describe('Cart Display Tests', () => {

        it('should display empty cart', async () => {
            await ProductsPage.clickShoppingCart();
            
            const isOnCartPage = await CartPage.isOnCartPage();
            expect(isOnCartPage).to.be.true;
            
            const isEmpty = await CartPage.isCartEmpty();
            expect(isEmpty).to.be.true;
        });

        it('should display cart with added items', async () => {
            // Add 2 products
            await ProductsPage.addProductToCart(0);
            await ProductsPage.addProductToCart(1);
            
            // Navigate to cart
            await ProductsPage.clickShoppingCart();
            
            // Verify items in cart
            const itemCount = await CartPage.getCartItemCount();
            expect(itemCount).to.equal(2);
        });

        it('should display correct item details in cart', async () => {
            // Get product details
            const productName = await ProductsPage.getProductName(0);
            const productPrice = await ProductsPage.getProductPrice(0);
            
            // Add to cart
            await ProductsPage.addProductToCart(0);
            await ProductsPage.clickShoppingCart();
            
            // Verify details match
            const cartItemName = await CartPage.getItemName(0);
            const cartItemPrice = await CartPage.getItemPrice(0);
            
            expect(cartItemName).to.equal(productName);
            expect(cartItemPrice).to.equal(productPrice);
        });

    });

    describe('Cart Operations Tests', () => {

        it('should remove item from cart', async () => {
            // Add product and navigate to cart
            await ProductsPage.addProductToCart(0);
            await ProductsPage.clickShoppingCart();
            
            // Verify item exists
            let itemCount = await CartPage.getCartItemCount();
            expect(itemCount).to.equal(1);
            
            // Remove item
            await CartPage.removeItem(0);
            
            // Verify cart is empty
            const isEmpty = await CartPage.isCartEmpty();
            expect(isEmpty).to.be.true;
        });

        it('should remove multiple items from cart', async () => {
            // Add 3 products
            await ProductsPage.addProductToCart(0);
            await ProductsPage.addProductToCart(1);
            await ProductsPage.addProductToCart(2);
            
            await ProductsPage.clickShoppingCart();
            
            // Remove first item
            await CartPage.removeItem(0);
            
            // Verify count decreased
            let itemCount = await CartPage.getCartItemCount();
            expect(itemCount).to.equal(2);
            
            // Remove another item
            await CartPage.removeItem(0);
            
            // Verify count decreased again
            itemCount = await CartPage.getCartItemCount();
            expect(itemCount).to.equal(1);
        });

        it('should continue shopping from cart', async () => {
            // Navigate to cart
            await ProductsPage.clickShoppingCart();
            
            // Click continue shopping
            await CartPage.continueShopping();
            
            // Verify back on products page
            const isOnProductsPage = await ProductsPage.isOnProductsPage();
            expect(isOnProductsPage).to.be.true;
        });

    });

    describe('Cart Persistence Tests', () => {

        it('should maintain cart items when navigating between pages', async () => {
            // Add products
            await ProductsPage.addProductToCart(0);
            await ProductsPage.addProductToCart(1);
            
            // Get cart count
            let cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('2');
            
            // Navigate to cart
            await ProductsPage.clickShoppingCart();
            
            // Navigate back to products
            await CartPage.continueShopping();
            
            // Verify cart count persisted
            cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('2');
        });

        it('should maintain cart state after adding more items', async () => {
            // Add first product
            await ProductsPage.addProductToCart(0);
            await ProductsPage.clickShoppingCart();
            
            // Go back and add another
            await CartPage.continueShopping();
            await ProductsPage.addProductToCart(1);
            
            // Return to cart
            await ProductsPage.clickShoppingCart();
            
            // Verify both items present
            const itemCount = await CartPage.getCartItemCount();
            expect(itemCount).to.equal(2);
        });

    });

    describe('Cart Edge Cases', () => {

        it('should handle adding same item multiple times', async () => {
            // Add same product twice
            await ProductsPage.addProductToCart(0);
            
            // Remove and re-add
            await ProductsPage.removeProductFromCart(0);
            await ProductsPage.addProductToCart(0);
            
            // Verify cart count
            const cartCount = await ProductsPage.getCartCount();
            expect(cartCount).to.equal('1');
        });

        it('should handle removing all items', async () => {
            // Add all 6 products
            for (let i = 0; i < 6; i++) {
                await ProductsPage.addProductToCart(i);
            }
            
            // Navigate to cart
            await ProductsPage.clickShoppingCart();
            
            // Remove all items
            for (let i = 5; i >= 0; i--) {
                await CartPage.removeItem(0);
                await browser.pause(200); // Small pause for DOM update
            }
            
            // Verify cart is empty
            const isEmpty = await CartPage.isCartEmpty();
            expect(isEmpty).to.be.true;
        });

    });

});
