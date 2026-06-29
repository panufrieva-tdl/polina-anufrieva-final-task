import { Locator, Page, expect } from "@playwright/test";

export class CheckoutPage {

    readonly page: Page;
    readonly placeOrderButton: Locator;
    readonly checkoutAddressBlockOne: Locator;
    readonly checkoutAddressBlockTwo:Locator;
    readonly checkoutCountry: Locator;
    readonly checkoutNumber: Locator;
    
    

    constructor(page: Page){
        this.page = page;

        this.placeOrderButton = page.getByRole("link", {name: "Place Order"});
        this.checkoutAddressBlockOne = page.locator('.address_address1.address_address2').nth(1);
        this.checkoutAddressBlockTwo = page.locator('.address_city.address_state_name.address_postcode').first();
        this.checkoutCountry = page.locator('.address_country_name').first();
        this.checkoutNumber = page.locator('.address_phone').first();
    }
async goto(){
    await this.page.goto('/checkout');

};

async assertNavigatedOnCheckoutPage() {
    await this.page.waitForURL(/checkout/);
};

async assertDeliveryAddress(address: string, city: string, state: string, country: string, mobileNumber: string) {
    await expect(this.checkoutAddressBlockOne).toContainText(address);
    await expect(this.checkoutAddressBlockTwo).toContainText(city);
    await expect(this.checkoutAddressBlockTwo).toContainText(state);
    //await expect(this.checkoutAddressBlockTwo).toContainText(zipCode);
    await expect(this.checkoutCountry).toContainText(country);
    await expect(this.checkoutNumber).toContainText(mobileNumber);
};

async clickPlaceOrderButton(){
    await this.placeOrderButton.click()
};

}