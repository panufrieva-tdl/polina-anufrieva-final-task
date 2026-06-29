import { Locator, Page, expect } from "@playwright/test";

export class PaymentConfirmationPage {

    readonly page: Page;
    readonly orderPlacedTitle: Locator;
    
    

    constructor(page: Page){
        this.page = page;

        this.orderPlacedTitle = page.getByRole('heading', { name: 'Order Placed!' });
    }
async goto(){
    await this.page.goto('/payment_done');

};

async assertNavigatedOnPaymentConfirmationPage() {
    await this.page.waitForURL(/payment_done/);
};

async assertOrderPlacedTitleVisible() {
    await expect(this.orderPlacedTitle).toBeVisible();

};
}