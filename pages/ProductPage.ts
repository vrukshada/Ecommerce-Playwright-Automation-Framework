import { Page, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly firstProductAddToCartButton: Locator;
    readonly cartIcon: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        // Pehle product ka 'Add to cart' button (Sauce Labs Backpack)
        this.firstProductAddToCartButton = page.locator('id=add-to-cart-sauce-labs-backpack');
        // Cart ka icon top right corner me
        this.cartIcon = page.locator('.shopping_cart_link');
        // Cart page ke andar ka Checkout button
        this.checkoutButton = page.locator('id=checkout');
    }

    async addProductToCart() {
        await this.firstProductAddToCartButton.click();
    }

    async goToCartAndCheckout() {
        await this.cartIcon.click();
        await this.checkoutButton.click();
    }
}