import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import testData from '../test-data/userDetails.json';

// Test 1: Sahi data ke sath order place karna (Positive Test)
test('SauceDemo End-to-End Checkout Flow - Data Driven', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigateTo();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/.*inventory/);

    await productPage.addProductToCart();
    await productPage.goToCartAndCheckout();

    await checkoutPage.fillCheckoutDetails(
        testData.validUser.firstName, 
        testData.validUser.lastName, 
        testData.validUser.postalCode
    );
    
    await checkoutPage.completeOrder();
    await expect(checkoutPage.successMessage).toHaveText('Thank you for your order!');
});

// Test 2: Galat/Khali data ke sath error check karna (Negative Test)
test('SauceDemo Checkout - Negative Testing (Empty Fields)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigateTo();
    await loginPage.login('standard_user', 'secret_sauce');

    await productPage.addProductToCart();
    await productPage.goToCartAndCheckout();

    // Khali details fill kar rahe hain (JSON se invalidUser ka data)
    await checkoutPage.fillCheckoutDetails(
        testData.invalidUser.firstName, 
        testData.invalidUser.lastName, 
        testData.invalidUser.postalCode
    );
    
    // Assertion: Check karna ki sahi error message aa raha hai ya nahi
    // Agar First Name khali hoga, toh SauceDemo dikhata hai: "Error: First Name is required"
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
});