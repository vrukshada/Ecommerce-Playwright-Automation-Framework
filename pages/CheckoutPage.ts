import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly successMessage: Locator;
    // Naya locator error message ke liye
    readonly errorMessage: Locator; 

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.locator('id=continue');
        this.finishButton = page.locator('id=finish');
        this.successMessage = page.locator('.complete-header');
        // SauceDemo me error container ka class hota hai error-message-container
        this.errorMessage = page.locator('[data-test="error"]'); 
    }

    async fillCheckoutDetails(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
        await this.continueButton.click();
    }

    async completeOrder() {
        await this.finishButton.click();
    }
}