import { Locator, Page, expect } from "@playwright/test";

export class PaymentPage {

    readonly page: Page;
    readonly nameOnCardInput: Locator;
    readonly cardNumberInput: Locator;
    readonly cvcInput: Locator;
    readonly expirationMonthInput: Locator;
    readonly expirationYearInput: Locator;
    readonly payAndConfirmOrderButton: Locator;
    
    

    constructor(page: Page){
        this.page = page;

        this.nameOnCardInput = page.locator('[name="name_on_card"]');
        this.cardNumberInput = page.locator('[name="card_number"]');
        this.cvcInput = page.locator('[name="cvc"]');
        this.expirationMonthInput = page.locator('[name="expiry_month"]');
        this.expirationYearInput = page.locator('[name="expiry_year"]');
        this.payAndConfirmOrderButton = page.getByRole('button', { name: 'Pay and Confirm Order' });
    }

    async goto(){
        await this.page.goto('/payment');
    };

    async assertNavigatedOnPaymentPage() {
        await this.page.waitForURL(/payment/);
    };
    
    async fillPaymentForm(nameOnCard: string, cardNumber: string, cvc: string, expirationMonth: string, expirationYear: string) {
        await this.nameOnCardInput.fill(nameOnCard);
        await this.cardNumberInput.fill(cardNumber);
        await this.cvcInput.fill(cvc);
        await this.expirationMonthInput.fill(expirationMonth);
        await this.expirationYearInput.fill(expirationYear);
    };

    async clickPayAndConfirmOrderButton() {
        await this.payAndConfirmOrderButton.click();
    };
}