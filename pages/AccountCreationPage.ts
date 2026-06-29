import { Locator, Page, expect } from "@playwright/test";

export class AccountCreationPage {

    readonly page: Page;
    readonly continueButton: Locator;
    readonly passwordInput: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly addressInput: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipCodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;
    

    constructor(page: Page){
    this.page = page;

        this.continueButton = page.getByRole('link', {name: 'Continue'});
        this.passwordInput = page.getByRole('textbox', { name: 'password'});
        this.firstNameInput = page.locator('[data-qa="first_name"]');
        this.lastNameInput = page.locator('[data-qa="last_name"]');
        this.addressInput = page.locator('[data-qa="address"]');
        this.stateInput = page.locator('[data-qa="state"]');
        this.cityInput = page.locator('[data-qa="city"]');
        this.zipCodeInput = page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
        this.createAccountButton = page.getByRole('button', {name: 'Create Account'});
    }

async clickContinueButton(){
    await this.continueButton.click();
};

async assertNavigatedOnCreationPage() {
    await this.page.waitForURL(/signup/);
};

async fillAccountCreationForm(password: string, firstName: string, lastName: string, address: string, state: string, city: string, zipCode: string, mobileNumber: string) {
    await this.passwordInput.fill(password);
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.addressInput.fill(address);
    await this.stateInput.fill(state);
    await this.cityInput.fill(city);
    await this.zipCodeInput.fill(zipCode);
    await this.mobileNumberInput.fill(mobileNumber);
};

async clickCreateAccountButton() {
    await this.createAccountButton.click();
};

async assertAccountCreated() {
    await this.page.waitForURL(/account_created/);
};
}