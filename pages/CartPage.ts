import { Locator, Page, expect } from "@playwright/test";

export class CartPage {

    readonly page: Page;
    readonly checkoutButton: Locator;
    
    

    constructor(page: Page){
        this.page = page;

        this.checkoutButton = page.locator('a', {hasText: "Proceed To Checkout"});
    }
async goto(){
    await this.page.goto('/view_cart');

};

async assertNavigationOnCartPage() {
    await this.page.waitForURL(/view_cart/);
};

async clickProceedToCheckoutButton(){
    await this.checkoutButton.click()
};

async assertNavigatedOnCheckoutPage() {
    await this.page.waitForURL(/checkout/);

};
}